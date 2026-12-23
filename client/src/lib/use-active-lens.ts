import { useLocation } from "wouter";
import { ROLE_LENSES, lensForPath, type LensSlug, type RoleLens } from "@/data/role-lenses";

const KEY = "kc-active-lens";

function readStored(): RoleLens | undefined {
  try {
    const slug = window.sessionStorage.getItem(KEY) as LensSlug | null;
    return slug ? ROLE_LENSES[slug] : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The lens the visitor arrived on. Landing on /design-engineer remembers it for the session,
 * so case studies, nav, and résumé links keep pointing at the right version.
 * Visiting "/" resets to the default lens.
 */
export function useActiveLens(): RoleLens {
  const [location] = useLocation();
  const fromPath = lensForPath(location);
  if (fromPath) {
    try {
      window.sessionStorage.setItem(KEY, fromPath.slug);
    } catch {
      /* storage blocked — fine */
    }
    return fromPath;
  }
  return readStored() ?? ROLE_LENSES.default;
}
