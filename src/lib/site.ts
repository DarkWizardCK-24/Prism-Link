/** The public address of the app. Server only: Vercel provides the domain, also after it changes. */
export const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "prism-link.vercel.app"}`;

export const SITE_NAME = "PrismLink";
export const TAGLINE = "One link. Every side of you.";
