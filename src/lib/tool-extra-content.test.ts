import { describe, expect, it } from "vitest";
import { TOOL_EXTRA_CONTENT } from "@/lib/tool-extra-content";
import { getToolBySlug } from "@/lib/tools-registry";

describe("TOOL_EXTRA_CONTENT", () => {
  for (const [slug, c] of Object.entries(TOOL_EXTRA_CONTENT)) {
    it(`${slug} is a real tool with complete content`, () => {
      expect(getToolBySlug(slug)).toBeTruthy();
      expect(c.howTo.length).toBeGreaterThanOrEqual(2);
      expect(c.notes.length).toBeGreaterThanOrEqual(2);
      expect(c.example.input.length).toBeGreaterThan(0);
      expect(c.example.output.length).toBeGreaterThan(0);
    });
  }
});
