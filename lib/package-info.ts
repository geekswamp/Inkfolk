import manifest from "../packages/avatars/package.json" with { type: "json" };

export const { name: packageName, version } = manifest;
// npm pack flattens a scoped name, e.g. @team/pkg becomes team-pkg.
export const archive = `${packageName.replace(/^@/, "").replace("/", "-")}-${version}.tgz`;
export const packageUrl = `https://www.npmjs.com/package/${packageName}`;
