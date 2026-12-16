import { styleIds, type Gender, type Settings } from "./generate.ts";
import { dice } from "./illustrations.ts";

export function galleryPath(seed: string, gender = "", style = "") {
  const query = new URLSearchParams();
  if (seed) query.set("name", seed);
  if (gender) query.set("gender", gender);
  if (style) query.set("style", style);
  return query.size ? "/gallery?" + query : "/gallery";
}

export function stylesPath(seed: string, gender = "", style = "") {
  const query = new URLSearchParams({ seed });
  if (gender) query.set("gender", gender);
  return "/styles" + (style ? "/" + style : "") + "?" + query;
}

export const examples = [
  "Nora",
  "Alex",
  "Aria",
  "Ellis",
  "Avery",
  "Leo",
  "Harper",
  "Sam",
  "Chris Kim",
  "Maya",
  "Jordan",
  "Sasha",
  "Oliver",
  "Taylor",
  "Anas",
  "Sara",
  "Skyler",
  "Max",
  "Amir",
  "Cleo",
  "Kai",
  "Ada Lee",
  "Milo",
  "Lily",
];
const firstNames = [
  ...examples,
  "Emi",
  "Leo Park",
  "Kai Lee",
  "Ari",
  "June",
  "Nico",
  "Rory",
  "Lucy",
  "Ada",
  "Bao",
  "Ethan",
  "Kim",
  "Noah",
  "Isla",
  "Sunny",
  "Hugo",
  "Theo",
  "Zoe",
  "Cam",
  "Ivy",
  "Eden",
  "Axel",
  "Zain",
  "Rey",
  "Ella",
  "Drew",
  "Uma",
  "Bryn",
  "Kira",
  "Asha",
  "Noor",
  "Troy",
  "Ezra",
  "Nina",
  "Yara",
  "Ravi",
  "Asha Rao",
  "Lena",
  "Ash",
  "Rae",
  "Sol",
  "Ren",
  "Idris",
  "Zara",
  "Ollie",
  "Lisa",
  "Ari Moon",
  "Nova",
  "Mia",
  "Eli",
  "Lou",
  "Luis",
  "Aiko",
  "Jin",
  "Jasper",
  "James",
  "Lila",
  "Jude",
  "Vera",
  "Arjun",
  "Yuki",
  "Sana",
  "Ava",
  "Anya",
  "Mika",
  "Mira",
  "Neil",
  "Mae",
  "Skye",
  "Ace",
  "Bea",
  "Alba",
  "Fern",
  "Eve",
  "Rio",
  "Will",
  "Cora",
  "Emma",
  "Nell",
  "Ali",
  "Louise",
  "Cole",
  "Maeve",
  "Dylan",
  "Nia",
  "Otto",
  "Kiran",
  "Kay",
  "Rumi",
  "Ian",
  "Tao",
  "June May",
  "Kit",
  "Sora",
  "Remy",
  "Finn",
  "Dev",
  "Misha",
  "Lola",
  "Evan",
  "Seth",
  "Milo Chen",
];
export function tiles(
  filter: string,
  seed: string,
  roll: number,
  quantity: number,
  gender: Gender | "" = "",
) {
  const list: Settings[] = [];
  const group = filter === "all" ? styleIds : [filter];
  const names = roll
    ? [...firstNames].sort(
        (a, b) =>
          dice(a)("shuffle/" + roll, 1000000) -
          dice(b)("shuffle/" + roll, 1000000),
      )
    : firstNames;
  for (let n = 0; list.length < quantity; n++) {
    const style = group[n % group.length];
    const offset = Math.floor(n / group.length);
    const cycle = Math.floor(offset / names.length);
    const suffix = offset ? " " + (offset + 1) : "";
    const name = seed
      ? seed.slice(0, 128 - suffix.length).replace(/[\uD800-\uDBFF]$/, "") +
        suffix
      : names[offset % names.length] + (cycle ? " " + (cycle + 1) : "");
    list.push({
      style,
      seed: name,
      shape: "square",
      ...(gender && { traits: { gender } }),
    });
  }
  return list;
}
