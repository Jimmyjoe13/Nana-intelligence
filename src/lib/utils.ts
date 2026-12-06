import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>,
  onDone?: () => void
) {
  if (typeof window === "undefined") {
    if (onDone) onDone();
    return;
  }

  let called = false;
  const done = () => {
    if (called) return;
    called = true;
    if (onDone) onDone();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gtag = (window as any).gtag;
  if (gtag) {
    if (onDone) {
      const timer = setTimeout(done, 450);
      gtag("event", eventName, {
        ...params,
        event_callback: () => {
          clearTimeout(timer);
          done();
        },
        event_timeout: 400,
      });
    } else {
      gtag("event", eventName, params);
    }
  } else if (onDone) {
    done();
  }
}
