/**
 * Which brand this build serves and where it lives.
 * The same code is deployed as two Vercel projects:
 * - SŌMA Experiences (default)
 * - VIBES by SŌMA, with NEXT_PUBLIC_SITE=vibes: the root address opens straight on VIBES.
 */
export const SITE: "soma" | "vibes" = process.env.NEXT_PUBLIC_SITE === "vibes" ? "vibes" : "soma";

const SOMA_DEFAULT_URL = "https://soma-experiences.vercel.app";
const VIBES_DEFAULT_URL = "https://vibes-by-soma.vercel.app";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined;

/** Public address of this build, without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || (SITE === "vibes" ? VIBES_DEFAULT_URL : SOMA_DEFAULT_URL)).replace(/\/$/, "");

/** Public address of SŌMA Experiences, used for the organizer link of VIBES. */
export const SOMA_URL = (process.env.NEXT_PUBLIC_SOMA_URL || (SITE === "soma" ? SITE_URL : SOMA_DEFAULT_URL)).replace(/\/$/, "");
