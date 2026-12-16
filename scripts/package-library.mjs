// npm pack and npm publish both run this from packages/avatars.
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = join(root, "packages/avatars");
const dist = join(pkg, "dist");
const compiler = join(root, "node_modules/typescript/bin/tsc");

function compile(directory, ...args) {
  execFileSync(
    process.execPath,
    [compiler, "-p", "tsconfig.library.json", "--outDir", directory, ...args],
    { cwd: root, stdio: "inherit" },
  );
  // TypeScript rewrites imports in JS but keeps .ts paths in declarations.
  for (const entry of readdirSync(directory).filter((name) =>
    name.endsWith(".d.ts"),
  )) {
    const path = join(directory, entry);
    writeFileSync(path, readFileSync(path, "utf8").replaceAll('.ts"', '.js"'));
  }
}

rmSync(dist, { recursive: true, force: true });
compile(dist);
compile(
  join(dist, "cjs"),
  "--module",
  "CommonJS",
  "--moduleResolution",
  "node",
);
writeFileSync(join(dist, "cjs/package.json"), '{"type":"commonjs"}\n');
copyFileSync(join(root, "LICENSE"), join(pkg, "LICENSE"));
