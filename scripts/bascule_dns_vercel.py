# -*- coding: utf-8 -*-
"""Bascule DNS de nana-intelligence.fr : GitHub Pages -> Vercel (zone OVH).
À blanc par défaut. Usage :
  python scripts/bascule_dns_vercel.py            -> affiche ce qui serait fait
  python scripts/bascule_dns_vercel.py --apply    -> applique
  python scripts/bascule_dns_vercel.py --rollback -> revient à GitHub Pages
Ne touche QUE l'enregistrement A de la racine et le CNAME www. Messagerie et sous-domaines du VPS intacts.
Clés OVH lues dans C:\\Users\\jimmy\\aggregate-full-app\\.env (jamais affichées).
"""
import sys, json, time, hashlib, urllib.request, pathlib
sys.stdout.reconfigure(encoding="utf-8")
ZONE = "nana-intelligence.fr"
GITHUB_IPS = ["185.199.108.153", "185.199.109.153", "185.199.110.153", "185.199.111.153"]
VERCEL_IP = "76.76.21.21"
WWW_GITHUB, WWW_VERCEL = "jimmyjoe13.github.io.", "cname.vercel-dns.com."

# --- Clés OVH (.env de l'agrégateur) ---
env = {}
for l in pathlib.Path(r"C:\Users\jimmy\aggregate-full-app\.env").read_text(encoding="utf-8").splitlines():
    if "=" in l and not l.strip().startswith("#"):
        k, v = l.split("=", 1); env[k.strip()] = v.strip().strip('"').strip("'")
def cle(*noms):
    for n in noms:
        if env.get(n): return env[n]
    raise SystemExit(f"clé OVH absente ({noms[0]})")
AK = cle("OVH_APPLICATION_KEY", "OVH_APP_KEY"); AS = cle("OVH_APPLICATION_SECRET", "OVH_APP_SECRET"); CK = cle("OVH_CONSUMER_KEY")
BASE = "https://eu.api.ovh.com/1.0"

def ovh(method, path, body=None):
    """Appel signé à l'API OVH 1.0."""
    url = BASE + path; data = json.dumps(body) if body is not None else ""
    ts = urllib.request.urlopen(BASE + "/auth/time").read().decode().strip()
    sig = "$1$" + hashlib.sha1("+".join([AS, CK, method, url, data, ts]).encode()).hexdigest()
    req = urllib.request.Request(url, data=data.encode() if data else None, method=method, headers={
        "X-Ovh-Application": AK, "X-Ovh-Consumer": CK, "X-Ovh-Timestamp": ts, "X-Ovh-Signature": sig, "Content-Type": "application/json"})
    r = urllib.request.urlopen(req).read().decode()
    return json.loads(r) if r else None

def records(ftype, sub):
    ids = ovh("GET", f"/domain/zone/{ZONE}/record?fieldType={ftype}&subDomain={sub}")
    return [ovh("GET", f"/domain/zone/{ZONE}/record/{i}") for i in ids]

mode = "apply" if "--apply" in sys.argv else "rollback" if "--rollback" in sys.argv else "dry"
cible_a = [VERCEL_IP] if mode != "rollback" else GITHUB_IPS
cible_www = WWW_VERCEL if mode != "rollback" else WWW_GITHUB
a = records("A", ""); www = records("CNAME", "www")
print("A racine actuels :", [r["target"] for r in a], "| www :", [r["target"] for r in www])
plan = []
for r in a:
    if r["target"] not in cible_a: plan.append(("DELETE", r["id"], r["target"]))
for ip in cible_a:
    if ip not in [r["target"] for r in a]: plan.append(("CREATE_A", None, ip))
for r in www:
    if r["target"] != cible_www: plan.append(("UPDATE_WWW", r["id"], cible_www))
print("Plan :", plan or "rien à faire")
if mode == "dry" or not plan: sys.exit(0)
for action, rid, val in plan:
    if action == "DELETE": ovh("DELETE", f"/domain/zone/{ZONE}/record/{rid}")
    elif action == "CREATE_A": ovh("POST", f"/domain/zone/{ZONE}/record", {"fieldType": "A", "subDomain": "", "target": val, "ttl": 0})
    elif action == "UPDATE_WWW": ovh("PUT", f"/domain/zone/{ZONE}/record/{rid}", {"target": val})
ovh("POST", f"/domain/zone/{ZONE}/refresh")
time.sleep(2)
print("Après :", [r["target"] for r in records("A", "")], "| www :", [r["target"] for r in records("CNAME", "www")])
