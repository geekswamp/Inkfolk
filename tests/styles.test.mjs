import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createAvatar,
  styles,
  avatarPath,
  parseSettings,
  playPath,
  combinationCount,
  compatibleTraits,
  showcasePath,
} from "../lib/generate.ts";
import { serveImage, raster } from "../server/images.ts";
import { createAvatar as fromPackage } from "../packages/avatars/dist/generate.js";

test("Every style round trips through playground, JS library, SVG, PNG, and metadata", async () => {
  assert.deepEqual(
    styles.map(({ id }) => id),
    ["folk", "ink", "studio", "clay", "doodle", "pop"],
  );
  for (const info of styles) {
    const settings = {
      style: info.id,
      seed: "Kai & Ana",
      scale: 93,
      flip: true,
      rotate: 7,
      size: 96,
      shape: "rounded",
      traits: Object.fromEntries(
        Object.entries(info.options).map(([k, v]) => [k, v[0]]),
      ),
    };
    const req = (f) =>
      new Request("https://example.test" + avatarPath(settings, f));
    const get = (f) => serveImage(req(f), settings.style, f);
    const svg = createAvatar(settings);
    assert.equal(fromPackage(settings), svg);
    assert.notEqual(createAvatar({ ...settings, seed: "Alex" }), svg);
    assert.equal(await get("svg").text(), svg);
    assert.equal(
      createAvatar(
        parseSettings(
          settings.style,
          new URL("https://example.test" + playPath(settings)).searchParams,
        ),
      ),
      svg,
    );
    const png = Buffer.from(await get("png").arrayBuffer());
    assert.equal(png.readUInt32BE(16), 96, info.id);
    assert.ok(png.length > 200);
    assert.equal((await get("json").json()).svg, avatarPath(settings));
    const first = get("svg");
    const check = req("svg");
    check.headers.set("If-None-Match", first.headers.get("ETag"));
    assert.equal(serveImage(check, info.id, "svg").status, 304);
  }
});
test("Style validation and seed escaping", () => {
  for (const bad of [
    { style: "constructor" },
    { style: "ink", traits: { hair: "red" } },
    { traits: { foo: "bar" } },
    { scale: 499 },
    { background: "red" },
    { seed: " " },
    { size: Infinity },
    { rotate: 0.5 },
    { motion: "true" },
  ]) {
    assert.throws(() => createAvatar({ seed: "Nora", style: "folk", ...bad }));
  }
  assert.doesNotMatch(
    createAvatar({ style: "folk", seed: '"><script>alert()</script>' }),
    /script/,
  );
  assert.throws(() =>
    parseSettings("folk", new URLSearchParams("seed=Nora&eyes=none")),
  );
});

test("the estimate sums the available styles and excludes the gender filter", () => {
  const expected = [132268032, 282624, 58982400, 18144000, 691200, 455270400];
  assert.deepEqual(
    styles.map((s) => s.combinations),
    expected,
  );
  assert.equal(
    combinationCount,
    expected.reduce((a, b) => a + b, 0),
  );
});
test("Showcase links and transitions keep gender and only shared traits", () => {
  for (const from of styles) {
    const traits = Object.fromEntries(
      Object.entries(from.options).map(([k, values]) => [k, values.at(-1)]),
    );
    for (const to of styles) {
      const kept = compatibleTraits(to.id, traits);
      assert.equal(kept.gender, "masculine");
      for (const [key, value] of Object.entries(traits))
        assert.equal(
          kept[key],
          to.options[key]?.includes(value) ? value : undefined,
        );
      const options = {
        style: to.id,
        seed: "Nora Diaz",
        shape: "rounded",
        traits: kept,
        flip: true,
      };
      const link = new URL(showcasePath(options), "https://example.test");
      assert.equal(
        createAvatar(parseSettings(to.id, link.searchParams)),
        createAvatar(options),
      );
    }
  }
});
test("Every declared trait renders as a valid PNG", () => {
  for (const { id: style, options } of styles)
    for (const [key, values] of Object.entries(options))
      for (const value of values) {
        const settings = {
          style,
          seed: "Mia",
          traits: { [key]: value },
          size: 64,
        };
        assert.doesNotMatch(createAvatar(settings), /undefined|NaN/);
        assert.equal(Buffer.from(raster(settings)).readUInt32BE(16), 64);
      }
});
