import { describe, expect, it } from "vitest";
import { EMBED_ORIGINS, parseEmbed } from "@/lib/embeds";
import { validateUsername } from "@/lib/username";
import nextConfig from "../../next.config";

describe("security headers", () => {
  it("let the browser show every supported player, and nobody frame the app", async () => {
    const [{ source, headers }] = await nextConfig.headers!();
    expect(source).toBe("/:path*");
    const policy = headers.find(({ key }) => key === "Content-Security-Policy")!.value;
    const frames = policy.split("; ").find((rule) => rule.startsWith("frame-src"))!.split(" ");
    for (const url of ["youtu.be/dQw4w9WgXcQ", "open.spotify.com/track/abc123", "soundcloud.com/artist/track"]) {
      const { origin } = new URL(parseEmbed(url)!.src);
      expect(EMBED_ORIGINS).toContain(origin);
      expect(frames).toContain(origin);
    }
    expect(policy).toContain("frame-ancestors 'none'");
  });
});

it("nobody can claim an address the app uses itself", () => {
  for (const name of ["robots.txt", "sitemap.xml", "favicon.ico", "icon.svg", "login", "dashboard"]) {
    expect(validateUsername(name)).toBe("That username is reserved.");
  }
});
