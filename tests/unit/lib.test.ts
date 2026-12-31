import { describe, expect, it } from "vitest";
import { unsavedFields } from "@/features/dashboard/useProfileDraft";
import { averageLuminance, isHex, luminance } from "@/lib/color";
import { parseEmbed } from "@/lib/embeds";
import { UsernameTakenError, errorMessage } from "@/lib/errors";
import { getPlatform } from "@/lib/platforms";
import { THEMES, getTheme, resolveTheme } from "@/lib/themes";
import { countdown, dayKey, fromLocalInput, startOfDay, toLocalInput } from "@/lib/time";
import { normalizeUrl, safeHref, withoutScheme } from "@/lib/url";
import { sanitizeUsername, validateUsername } from "@/lib/username";

describe("url", () => {
  it.each([
    ["example.com", "https://example.com"],
    [" http://a.b/c ", "http://a.b/c"],
    ["mailto:a@b.co", "mailto:a@b.co"],
    ["localhost:3000", "https://localhost:3000"],
    ["", ""],
    ["nodots", ""],
    ["mailto:", ""],
    ["javascript:alert(1)", ""],
    ["data:text/html,x", ""],
    ["ftp://a.b", ""],
  ])("normalizes %j to %j", (input, output) => {
    expect(normalizeUrl(input)).toBe(output);
  });

  it("never links to an unsafe address", () => {
    expect(safeHref("javascript:alert(1)")).toBe("#");
  });

  it("shortens addresses for display", () => {
    expect(withoutScheme("https://github.com/mia")).toBe("github.com/mia");
  });
});

describe("username", () => {
  it("accepts valid names and explains the others", () => {
    expect(validateUsername("mia_r.1")).toBeNull();
    for (const bad of ["ab", "a".repeat(25), "Mia", "mia rivera", "é-é"]) expect(validateUsername(bad)).toMatch("3–24");
    expect(validateUsername("admin")).toBe("That username is reserved.");
  });

  it("drops invalid characters while typing", () => {
    expect(sanitizeUsername("Mia Rivera!")).toBe("miarivera");
  });
});

describe("embeds", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["youtu.be/dQw4w9WgXcQ?t=3", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["youtube.com/shorts/dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://open.spotify.com/intl-de/track/abc123", "https://open.spotify.com/embed/track/abc123"],
  ])("embeds %s", (url, src) => {
    expect(parseEmbed(url)?.src).toBe(src);
  });

  it.each(["", "example.com", "youtube.com/@mia", "https://youtube.com.evil.com/watch?v=dQw4w9WgXcQ", "soundcloud.com"])("refuses %j", (url) => {
    expect(parseEmbed(url)).toBeNull();
  });
});

describe("colours and themes", () => {
  it("measures brightness", () => {
    expect(luminance("#000000")).toBe(0);
    expect(luminance("#ffffff")).toBeCloseTo(1);
    expect(averageLuminance("#000000", "#ffffff")).toBeCloseTo(0.5);
  });

  it("only accepts six-digit hex colours", () => {
    expect([isHex("#A1b2c3"), isHex("#fff"), isHex("red"), isHex(undefined)]).toEqual([true, false, false, false]);
  });

  it("falls back to a theme that exists", () => {
    expect(THEMES).toContain(getTheme("no-such-theme"));
  });

  it("only darkens photo backgrounds", () => {
    expect(resolveTheme({ theme: "aurora" }).overlay).toBeNull();
    expect(resolveTheme({ theme: "aurora", bgType: "image", bgImage: "https://a.b/c.png", bgOverlay: 40 }).overlay).toBeCloseTo(0.4);
  });
});

describe("time", () => {
  it("converts to and from date inputs", () => {
    expect(toLocalInput(fromLocalInput("2026-07-01T09:05"))).toBe("2026-07-01T09:05");
    expect([toLocalInput(null), fromLocalInput(""), fromLocalInput("x")]).toEqual(["", null, null]);
  });

  it("steps by calendar day over a clock change", () => {
    const sunday = new Date("2026-03-08T12:00").getTime();
    expect(startOfDay(sunday, 1) - startOfDay(sunday)).toBe(23 * 3_600_000);
    expect(dayKey(startOfDay(sunday, 1))).toBe("2026-03-09");
  });

  it("describes the time left", () => {
    expect([10, 45 * 60_000, 192 * 60_000, 52 * 3_600_000].map(countdown)).toEqual(["1m", "45m", "3h 12m", "2d 4h"]);
  });
});

describe("errors", () => {
  it("translates Firebase codes, passes on our own messages and has a fallback", () => {
    expect(errorMessage({ code: "auth/wrong-password", message: "raw" })).toBe("Incorrect email or password.");
    expect(errorMessage(new UsernameTakenError())).toBe("That username is already taken.");
    expect(errorMessage(undefined)).toMatch("Something went wrong");
  });
});

it("recognises platforms from half an address", () => {
  expect(getPlatform("instagram.com/mia").name).toBe("Instagram");
});

it("keeps what was edited while saving", () => {
  expect(unsavedFields({ bio: "new", theme: "mint" }, { bio: "old", theme: "mint" })).toEqual({ bio: "new" });
});
