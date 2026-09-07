import { describe, expect, it } from "vitest";
import {
  ATHLETE_COUNTRY_CODES,
  athletes,
  getAthlete,
  getAthleteSlugs,
  getAthletesByCountry,
  getRelatedAthletes,
  pickPromoAthletes,
} from "@/lib/athletes";
import { getAllPostIds } from "@/lib/posts";

describe("athletes catalog", () => {
  it("starts with 5 English and 5 German pages", () => {
    const en = athletes.filter((athlete) => athlete.lang === "en");
    const de = athletes.filter((athlete) => athlete.lang === "de");
    expect(en).toHaveLength(5);
    expect(de).toHaveLength(5);
  });

  it("covers every listed country", () => {
    const codes = new Set(athletes.map((athlete) => athlete.country));
    expect([...ATHLETE_COUNTRY_CODES].every((code) => codes.has(code))).toBe(
      true,
    );
  });

  it("uses unique slugs and looks up by slug", () => {
    const slugs = getAthleteSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getAthlete("ronnie-coleman")?.name).toBe("Ronnie Coleman");
    expect(getAthlete("missing")).toBeUndefined();
  });

  it("groups by country in SEO order", () => {
    const groups = getAthletesByCountry();
    expect(groups.map((group) => group.country.code)).toEqual([
      "US",
      "GB",
      "AU",
      "IE",
      "DE",
      "AT",
      "CH",
    ]);
  });

  it("prefers same-country related athletes", () => {
    const related = getRelatedAthletes("ronnie-coleman", 3);
    expect(related[0]?.country).toBe("US");
    expect(related.every((athlete) => athlete.slug !== "ronnie-coleman")).toBe(
      true,
    );
  });

  it("picks two other athletes for ad slots", () => {
    let i = 0;
    const sequence = [0.1, 0.8, 0.3, 0.9, 0.2, 0.6, 0.4, 0.7, 0.15, 0.55];
    const picks = pickPromoAthletes("ronnie-coleman", () => {
      const value = sequence[i % sequence.length] ?? 0.5;
      i += 1;
      return value;
    });
    expect(picks).not.toBeNull();
    expect(picks?.diet.slug).not.toBe("ronnie-coleman");
    expect(picks?.training.slug).not.toBe("ronnie-coleman");
    expect(picks?.diet.slug).not.toBe(picks?.training.slug);
  });

  it("uses unique long-tail titles and FAQ on every page", () => {
    const titles = athletes.map((athlete) => athlete.seoTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const athlete of athletes) {
      expect(athlete.faqs.length).toBeGreaterThanOrEqual(3);
      expect(athlete.h1.length).toBeGreaterThan(20);
      expect(athlete.relatedPostIds.length).toBeGreaterThan(0);
    }
  });

  it("points related posts at real blog slugs", () => {
    const postIds = new Set(getAllPostIds());
    for (const athlete of athletes) {
      for (const id of athlete.relatedPostIds) {
        expect(postIds.has(id)).toBe(true);
      }
    }
  });
});
