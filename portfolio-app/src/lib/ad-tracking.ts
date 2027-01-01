// Remembers which ad a visitor came from, for the browser session.
// gbraid / wbraid are the click IDs Google sends instead of gclid for some iPhone clicks.

const TRACKING_KEYS = [
  "utm_source", "utm_campaign", "utm_medium", "utm_term", "gclid", "gbraid", "wbraid", "fbclid",
] as const;

type Tracking = Partial<Record<(typeof TRACKING_KEYS)[number], string>>;

function fromUrl(): Tracking {
  const params = new URLSearchParams(window.location.search);
  const out: Tracking = {};
  for (const key of TRACKING_KEYS) {
    const val = params.get(key);
    if (val) out[key] = val.slice(0, 200);
  }
  return out;
}

/** Saves the ad details from the page URL. A new ad click replaces the previous one. */
export function saveAdTracking() {
  const current = fromUrl();
  if (Object.keys(current).length === 0) return;
  try {
    for (const key of TRACKING_KEYS) {
      if (current[key]) sessionStorage.setItem(`lead_${key}`, current[key]);
      else sessionStorage.removeItem(`lead_${key}`);
    }
  } catch {
    // Storage can be blocked; the form then uses the page URL only.
  }
}

export function readAdTracking(): Tracking {
  const current = fromUrl();
  if (Object.keys(current).length > 0) return current;
  const out: Tracking = {};
  try {
    for (const key of TRACKING_KEYS) {
      const val = sessionStorage.getItem(`lead_${key}`);
      if (val) out[key] = val;
    }
  } catch {}
  return out;
}
