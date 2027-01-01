import type { NextConfig } from "next";
import { EMBED_ORIGINS } from "./src/lib/embeds";

const isDev = process.env.NODE_ENV !== "production";
const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
const authOrigin = authDomain ? [`https://${authDomain}`] : [];

const contentSecurityPolicy = Object.entries({
  "default-src": ["'self'"],
  // Next.js needs inline scripts; Firebase Auth loads a helper from apis.google.com on some phones.
  "script-src": ["'self'", "'unsafe-inline'", "https://apis.google.com", ...(isDev ? ["'unsafe-eval'"] : [])],
  "style-src": ["'self'", "'unsafe-inline'"],
  // Owners can use pictures from any site.
  "img-src": ["'self'", "data:", "blob:", "https:", "http:"],
  "font-src": ["'self'"],
  "connect-src": [
    "'self'",
    "https://firestore.googleapis.com",
    "https://identitytoolkit.googleapis.com",
    "https://securetoken.googleapis.com",
    "https://www.googleapis.com",
    ...(isDev ? ["ws:"] : []),
  ],
  "frame-src": [...EMBED_ORIGINS, ...authOrigin],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
})
  .map(([name, values]) => `${name} ${values.join(" ")}`)
  .join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      ],
    },
  ],
};

export default nextConfig;
