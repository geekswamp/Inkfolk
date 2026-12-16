import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fingerprints } from "../scripts/snapshot-faces.mjs";
import { raster } from "../server/images.ts";
import {
  createAvatar,
  genders,
  styleIds,
  getStyle,
  parseSettings,
} from "../lib/generate.ts";

test("v1 faces never change", () => {
  const want = JSON.parse(readFileSync("tests/fixtures/faces-v1.json", "utf8"));
  const got = fingerprints();
  const changed = Object.keys(want).filter((key) => want[key] !== got[key]);
  assert.deepEqual(
    changed,
    [],
    "These faces changed: " + changed.slice(0, 5).join(", "),
  );
});

const people = Array.from({ length: 300 }, (_, i) => "person-" + i);
const draw = (style, seed, gender) =>
  createAvatar({
    style,
    seed,
    motion: false,
    traits: gender ? { gender } : {},
  });

test("gender is stable: same name and gender give the same face", () => {
  for (const gender of genders)
    for (const style of styleIds)
      assert.equal(draw(style, "Nora", gender), draw(style, "Nora", gender));
});

test("Folks keeps its original automatic beard choices", () => {
  const beard = "M44 81Q52 107";
  for (const seed of people) {
    assert.ok(!draw("folk", seed, "feminine").includes(beard), seed);
    const masc = parseSettings(
      "folk",
      new URLSearchParams({ seed, gender: "masculine" }),
    );
    assert.equal(masc.traits.gender, "masculine");
  }
  const mascBeards = people.filter((seed) =>
    draw("folk", seed, "masculine").includes(beard),
  );
  assert.ok(mascBeards.length > 60, "masculine faces should often have beards");
});

test("all six styles change visible pixels with gender, not just SVG ids", () => {
  for (const style of styleIds) {
    assert.deepEqual(getStyle(style).options.gender, ["feminine", "masculine"]);
    for (const seed of ["Nora Diaz", "Ari", "user-17", "李雷", "🌿"]) {
      const [a, b] = genders.map((gender) =>
        raster({ style, seed, size: 96, traits: { gender } }),
      );
      assert.ok(!Buffer.from(a).equals(b), style + " " + seed);
    }
    assert.throws(() =>
      parseSettings(
        style,
        new URLSearchParams({ seed: "A", gender: "unknown" }),
      ),
    );
  }
});

test("manual hair is respected in every preset and style", () => {
  for (const style of styleIds) {
    const { options } = getStyle(style);
    const seed = "user-104";
    for (const gender of genders) {
      const drawHair = (hair) =>
        Buffer.from(
          raster({
            seed,
            style,
            size: 96,
            traits: { gender, ...(hair && { hair }) },
          }),
        ).toString("base64");
      const manual = new Set(options.hair.map(drawHair));
      assert.equal(manual.size, options.hair.length, style + " " + gender);
      assert.ok(
        manual.has(drawHair()),
        style + " auto must be available manually",
      );
    }
  }
});
