import { describe, expect, it } from "vitest";
import { cleanFields, previewFields, previewNewItem, validateFields } from "@/features/links/itemFields";
import { EMPTY_FIELDS } from "@/lib/types";

const fields = (extra = {}) => ({ ...EMPTY_FIELDS, title: "Mine", url: "example.com", ...extra });

describe("validateFields", () => {
  it("accepts complete items", () => {
    expect(validateFields("link", fields())).toBeNull();
    expect(validateFields("header", fields({ url: "" }))).toBeNull();
    expect(validateFields("divider", EMPTY_FIELDS)).toBeNull();
    expect(validateFields("embed", fields({ title: "", url: "https://youtu.be/dQw4w9WgXcQ" }))).toBeNull();
  });

  it.each([
    ["link", { title: " " }, "Please enter a title."],
    ["link", { url: "javascript:alert(1)" }, "Enter a valid URL."],
    ["embed", { url: "example.com" }, "Paste a YouTube, Spotify or SoundCloud link."],
    ["group", { gradFrom: "red" }, "Pick a valid card colour."],
    ["link", { startAt: 5, endAt: 5 }, "The end time must be after the start time."],
  ] as const)("rejects a bad %s: %o", (kind, extra, message) => {
    expect(validateFields(kind, fields(extra))).toBe(message);
  });
});

it("tidies fields before saving", () => {
  expect(cleanFields("link", fields({ title: " Mine " }))).toMatchObject({ title: "Mine", url: "https://example.com" });
});

it("keeps a half-typed address in the preview", () => {
  expect(previewFields("link", fields({ url: "exam" })).url).toBe("exam");
});

it("previews a new item only once something is typed", () => {
  expect(previewNewItem("link", null, EMPTY_FIELDS)).toBeNull();
  expect(previewNewItem("link", "g", fields())).toMatchObject({ groupId: "g", active: true, title: "Mine" });
});
