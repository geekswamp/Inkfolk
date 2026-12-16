import { test } from "node:test";
import { archive, packageName, version } from "../lib/package-info.ts";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("the npm archive installs offline and works with ESM, CommonJS, TypeScript and React", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "inkfolk-consumer-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const file = resolve("public", archive);
  const run = (command, args) =>
    execFileSync(command, args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "inherit"],
    });
  writeFileSync(
    join(cwd, "package.json"),
    '{"name":"consumer","private":true}',
  );
  run("npm", [
    "install",
    "--offline",
    "--cache",
    join(cwd, "cache"),
    "--ignore-scripts",
    "--no-fund",
    "--no-audit",
    file,
  ]);
  const probe = (source) =>
    run(process.execPath, ["--input-type=module", "--eval", source]);
  const installed = join(cwd, "node_modules", packageName);
  const metadata = JSON.parse(
    readFileSync(join(installed, "package.json"), "utf8"),
  );
  assert.equal(metadata.name, packageName);
  assert.equal(metadata.version, version);
  assert.equal(metadata.license, "MIT");
  assert.equal(
    readFileSync(join(installed, "LICENSE"), "utf8"),
    readFileSync("LICENSE", "utf8"),
  );
  // A dependency-free consumer must work without React installed.
  const result = probe(`
    import assert from "node:assert/strict";
    import {createRequire} from "node:module";
    import * as sdk from "${packageName}";
    const require = createRequire(import.meta.url);
    const cjs = require("${packageName}");
    assert.throws(()=>require.resolve("react"), { code:"MODULE_NOT_FOUND" });
    assert.equal(sdk.styles.length, 6);
    for(const style of sdk.styleIds) {
      for(const gender of sdk.genders){
        const design = {seed: "Ari",style,traits:{gender}};
        const svg = sdk.createAvatar(design);
        assert.equal(svg, cjs.createAvatar(design));
        assert.equal(decodeURIComponent(sdk.createAvatarDataUri(design).split(",")[1]),svg);
      }
    }
    console.log(require("${packageName}/package.json").version);
  `);
  assert.equal(result.trim(), version);
  // Reuse the real optional peer and type dependencies from the app, offline.
  for (const name of ["react", "react-dom", "@types"])
    symlinkSync(
      resolve("node_modules", name),
      join(cwd, "node_modules", name),
      "junction",
    );
  probe(`
    import assert from "node:assert/strict";
    import {createElement} from "react";
    import {renderToStaticMarkup} from "react-dom/server";
    import {createRequire} from "node:module";
    import {Avatar} from "${packageName}/react";
    import {createAvatarDataUri} from "${packageName}";
    const require = createRequire(import.meta.url);
    for(const component of [Avatar,require("${packageName}/react").Avatar]) {
      const traits={ gender:"feminine", eyes:"happy" };
      const props={ seed:"Taylor", size:48, traits };
      const html=renderToStaticMarkup(createElement(component,{ ...props,variant:"clay",alt:"Taylor",style:{display:"block"} }));
      assert.ok(html.includes(createAvatarDataUri({...props, style:"clay"})));
      assert.match(html,/width="48" height="48"/);
      assert.match(html,/style="display:block"/);
      assert.doesNotMatch(html,/variant=|traits=/);
    }
  `);
  const sample = `
    import { createAvatar, type AvatarOptions, type Gender, type TraitsFor } from "${packageName}";
    import { Avatar, type AvatarProps } from "${packageName}/react";
    const gender:Gender = "feminine";
    const traits = { gender, prop:"coffee" } satisfies TraitsFor<"doodle">;
    const settings = { seed:"Kit", style:"doodle", traits } satisfies AvatarOptions;
    const svg:string = createAvatar(settings);
    const profile:AvatarProps = { seed:"Kit", variant:"doodle", traits, style:{display:"block"} };
    Avatar(profile);
    // @ts-expect-error Incorrect trait for this style
    const bad:AvatarOptions = { style:"clay", seed:"Kit", traits:{prop:"coffee"} };
    // @ts-expect-error Omit gender to use the full range
    const invalid:Gender = "any";
  `;
  for (const suffix of ["mts", "cts"])
    writeFileSync(join(cwd, "consumer." + suffix), sample);
  run(process.execPath, [
    resolve("node_modules/typescript/bin/tsc"),
    "--noEmit",
    "--target",
    "ES2022",
    "--strict",
    "--module",
    "NodeNext",
    "--moduleResolution",
    "NodeNext",
    "--types",
    "react",
    "consumer.mts",
    "consumer.cts",
  ]);
});
