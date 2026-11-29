import Link from "next/link";

// Page 404 simple : les anciennes URL sont redirigées en 301 par vercel.json
// (voir scripts/generer_vercel_json.py), plus de redirection JavaScript.
export default function NotFound() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem 1rem", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ fontSize: "4rem", fontWeight: 700, marginBottom: "1rem" }}>404</div>
      <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Oups ! Cette page n&apos;existe pas.</h1>
      <p style={{ color: "#666", marginBottom: "2rem", maxWidth: "480px" }}>
        Le lien que vous avez suivi est peut-être cassé ou la page a été déplacée.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/" style={{ padding: "0.75rem 1.5rem", background: "#f97316", color: "#fff", textDecoration: "none", borderRadius: "6px", fontWeight: 600 }}>
          Retour à l&apos;accueil
        </Link>
        <Link href="/agence-lead-generation/" style={{ padding: "0.75rem 1.5rem", border: "1px solid #333", color: "#333", textDecoration: "none", borderRadius: "6px", fontWeight: 600 }}>
          Voir nos services
        </Link>
      </div>
    </div>
  );
}
