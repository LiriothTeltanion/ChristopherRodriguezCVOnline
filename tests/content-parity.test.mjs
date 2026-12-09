// Bilingual content parity checks for the portfolio data layer.
//
// The site renders every visible string from src/data in English and Spanish.
// These tests catch the two mistakes that are easy to miss in review: a key
// added to one language only, and a localized field left empty.
//
// The data modules have no runtime imports (only `import type`), so Node can
// load them directly with its built-in TypeScript type stripping (Node 22.18+).
import assert from "node:assert/strict";
import test from "node:test";

import { translations } from "../src/data/translations.ts";
import { previousExperience } from "../src/data/experience.ts";
import { metrics, getVisibleMetrics, SHOW_UNVERIFIED_METRICS } from "../src/data/metrics.ts";
import { services, servicesAvailabilityNote } from "../src/data/services.ts";
import { profile } from "../src/data/profile.ts";
import { seo } from "../src/data/seo.ts";
import { publications } from "../src/data/publications.ts";

/** Lists every leaf path ("nav.about") with its value. */
function leaves(value, prefix = "") {
  if (value === null || typeof value !== "object") return [[prefix, value]];
  return Object.entries(value).flatMap(([key, child]) =>
    leaves(child, prefix ? `${prefix}.${key}` : key),
  );
}

/** Finds every { en, es } pair, however deep it sits in a record. */
function localizedPairs(value, prefix = "") {
  if (value === null || typeof value !== "object") return [];
  const own = "en" in value || "es" in value ? [[prefix, value]] : [];
  return own.concat(
    Object.entries(value).flatMap(([key, child]) =>
      localizedPairs(child, prefix ? `${prefix}.${key}` : key),
    ),
  );
}

// A localized value is either a string or a list of strings (SEO keywords).
const isFilled = (text) =>
  Array.isArray(text)
    ? text.length > 0 && text.every(isFilled)
    : typeof text === "string" && text.trim().length > 0;

test("UI translations expose the same keys in English and Spanish", () => {
  const english = leaves(translations.en)
    .map(([path]) => path)
    .sort();
  const spanish = leaves(translations.es)
    .map(([path]) => path)
    .sort();
  assert.deepEqual(spanish, english);
});

test("no UI translation is left empty", () => {
  for (const language of ["en", "es"]) {
    for (const [path, text] of leaves(translations[language])) {
      if (typeof text === "string") {
        assert.ok(isFilled(text), `translations.${language}.${path} is empty`);
      }
    }
  }
});

test("the Spanish UI declares its own document language", () => {
  assert.equal(translations.en.meta.htmlLang, "en");
  assert.equal(translations.es.meta.htmlLang, "es");
});

const records = {
  previousExperience,
  metrics,
  services,
  servicesAvailabilityNote,
  profile,
  seo,
  publications,
};

for (const [name, record] of Object.entries(records)) {
  test(`every localized field in ${name} has English and Spanish text`, () => {
    const pairs = localizedPairs(record);
    assert.ok(pairs.length > 0, `${name} should contain localized text`);
    for (const [path, pair] of pairs) {
      assert.ok(isFilled(pair.en), `${name}.${path}.en is missing or empty`);
      assert.ok(isFilled(pair.es), `${name}.${path}.es is missing or empty`);
    }
  });
}

test("record ids are unique so React keys and anchors stay stable", () => {
  for (const [name, list] of Object.entries({ previousExperience, metrics, services })) {
    const ids = list.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, `${name} has a duplicate id`);
  }
});

test("headline metrics withhold claims that still need verification", () => {
  const visible = getVisibleMetrics();
  if (SHOW_UNVERIFIED_METRICS) {
    assert.equal(visible.length, metrics.length);
  } else {
    assert.ok(visible.every((metric) => metric.sourceStatus !== "verificationRecommended"));
    assert.equal(
      visible.length,
      metrics.filter((metric) => metric.sourceStatus !== "verificationRecommended").length,
    );
  }
});
