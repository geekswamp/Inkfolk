// Cut-paper fashion portraits, drawn in three-quarter view.
import {
  blink,
  dot,
  genders,
  pickHair,
  g,
  glint,
  oval,
  p,
  pick,
  repeat,
  type Dice,
  type Traits,
} from "./illustrations.ts";

export const studioOptions = {
  gender: genders,
  hair: [
    "sweep",
    "bob",
    "curls",
    "puff",
    "bun",
    "crop",
    "waves",
    "braids",
    "mullet",
    "scarf",
  ],
  outfit: ["crew", "sailor", "jacket", "stripes", "rollneck", "bloom"],
  glasses: ["none", "round", "cat", "shades"],
  mouth: ["smile", "grin", "calm", "laugh", "smirk"],
  jewelry: ["none", "hoop", "star", "stud"],
  tone: ["honey", "peach", "umber", "cocoa", "rose", "iris", "coral", "amber"],
} as const;

export const studioPaper = [
  "#ffca39",
  "#b4a6ff",
  "#ff8e79",
  "#84d8ff",
  "#aee27a",
  "#ffacd9",
  "#5edecc",
  "#ffc58f",
];
const ink = "#18162c",
  milk = "#fff8e9";
const pigments = [
  "#e75e34",
  "#ffb491",
  "#ac5441",
  "#7c3b36",
  "#f27db3",
  "#9395ff",
  "#ff7662",
  "#f7973d",
];
// A coordinated jacket, lining and detail ink, independent of the background.
const fabrics = [
  ["#384fe5", "#ffb9e6", milk],
  ["#f0442f", "#ffde52", milk],
  ["#075951", "#93f6cb", milk],
  ["#fe8fc8", "#8e1446", ink],
  ["#292346", "#af9eff", milk],
  ["#ffda43", "#ea4734", ink],
  ["#8444d9", "#ffae3d", milk],
  [milk, "#3f4fda", ink],
];

const manes = [
  ink,
  ink,
  "#172457",
  "#381640",
  "#341933",
  "#263c8d",
  "#ad242c",
  ink,
];
export const studioVariations = {
  hairColor: new Set(manes).size,
  fabric: fabrics.length,
  freckles: 2,
  eyes: 2,
};

const line = (d: string, stroke = ink, width = 1.7) =>
  p(d, "none", width, stroke);

function clothes(outfit: string, skin: string, [cloth, trim, seam]: string[]) {
  const neck =
    p("M63 75L92 85L91 112Q92 120 105 122Q77 141 49 119Q63 117 63 104Z", skin) +
    p("M63 81L92 81L91 111Q72 106 63 93Z", ink);
  const shirt = p(
    "M-7 172C-1 133 22 123 52 116Q77 111 96 116C132 117 153 139 170 171Z",
    cloth,
  );
  const seams = line("M29 146L35 167M126 143L133 163", seam, 1.4);
  if (outfit === "rollneck")
    return (
      neck +
      shirt +
      p("M47 128L46 111Q70 117 100 109L105 128Z", cloth) +
      line("M51 116Q75 122 96 115M47 122Q83 135 105 121", seam, 1.4) +
      seams
    );
  const collar = p("M48 118Q77 154 106 118L99 113Q75 135 56 113Z", trim);
  const pattern: Traits = {
    crew:
      collar +
      seams +
      g(
        "translate(52 147) rotate(14)",
        glint(0, 0, 1, trim) + glint(8, -6, 0.43, seam),
      ),
    sailor:
      p(
        "M50 112Q69 126 78 126L65 147L41 120ZM78 126L93 111L109 118L103 144Z",
        trim,
      ) +
      line("M77 127L81 166", seam) +
      dot(85, 144, 2.1, seam) +
      dot(86, 156, 2.1, seam) +
      seams,
    jacket:
      p("M46 116L77 132L99 115L104 165H50Z", milk) +
      p(
        "M54 110L77 163L38 137L47 131L32 124ZM93 111L90 165L115 134L107 129L117 122Z",
        trim,
      ) +
      seams,
    stripes:
      repeat(3, (i) =>
        line(
          `M${[25, 12, 4][i]} ${132 + i * 12}q53 14 ${[101, 127, 147][i]} 0`,
          trim,
          5,
        ),
      ) +
      collar +
      seams,
    bloom:
      repeat(4, (i) =>
        g(
          `translate(${[21, 52, 100, 136][i]} ${[151, 135, 149, 147][i]}) scale(${i % 2 ? 1 : 1.35})`,
          repeat(5, (j) => g(`rotate(${72 * j})`, oval(0, -6, 3.4, 5, trim))) +
            dot(0, 0, 3.4, seam),
        ),
      ) + collar,
  };
  return shirt + neck + pattern[outfit];
}

function hairdo(cut: string, color: string, trim: string) {
  const back: Traits = {
    waves: p(
      "M47 37C10 32 25 76 11 82C-6 93 6 121 22 122C38 149 66 123 76 119L118 118C145 121 156 94 131 74Q119 66 119 47Z",
      color,
    ),
    puff:
      dot(37, 42, 27, color) + dot(26, 67, 21, color) + dot(48, 20, 16, color),
    bun:
      dot(45, 29, 22, color) +
      p("M33 18Q18 34 32 42M43 15Q26 32 39 42", "none", 1.4, milk),
    bob: p("M34 59Q27 96 20 105Q63 118 130 103Q118 77 121 48Z", color),
    mullet: p(
      "M42 50Q36 95 23 103L40 97L37 109L50 101L63 109L96 94L122 100L118 85L128 91L116 58Z",
      color,
    ),
    braids: repeat(2, (i) =>
      g(
        i ? "translate(79 -3)" : "translate(0 0)",
        repeat(5, (j) =>
          oval([36, 39, 39, 36, 34][j], 60 + j * 13, 10 - j, 11, color),
        ) +
          dot(34, 116, 5, trim) +
          oval(32, 126, 7, 9, color),
      ),
    ),
    scarf: p(
      "M36 66Q27 98 11 108Q47 109 59 93Q41 120 40 136Q58 135 73 92L116 89L123 99Q124 66 117 41Z",
      trim,
    ),
  };
  const front: Traits = {
    crop:
      p(
        "M45 74Q29 48 48 31Q52 16 79 17L116 18Q132 32 113 43L63 44L60 70Z",
        color,
      ) + line("M41 51L51 46M42 57L52 52", milk, 1.4),
    sweep:
      p(
        "M39 76C29 62 31 22 64 27C75 8 112 26 116 8C143 33 112 54 71 39Q68 54 58 60L58 76Z",
        color,
      ) + line("M62 34Q74 29 90 32T115 26", milk, 1.3),
    bob:
      p(
        "M32 87C26 20 61 13 88 23C109 15 131 39 119 70Q105 57 98 37Q83 58 62 61L61 107L28 102Z",
        color,
      ) + line("M34 94Q45 83 41 71M95 30Q83 43 67 46", milk, 1.4),
    curls:
      p("M43 72Q18 42 47 27Q79 9 112 25L116 41Q87 34 60 46L58 78Z", color) +
      repeat(6, (i) =>
        dot(
          39 + 14 * i,
          [45, 30, 27, 23, 32, 29][i],
          [13, 17, 18, 15, 15, 13][i],
          color,
        ),
      ) +
      line("M35 44q-1-8 8-7M54 24q6-8 12-2M91 31q0-9 8-8", milk, 1.5),
    bun:
      p("M41 79Q25 31 66 23C77 15 107 16 116 41Q94 48 69 38L58 77Z", color) +
      line("M42 42Q61 17 92 26", milk, 1.4),
    puff:
      p("M41 76Q30 10 86 20Q116 19 119 49Q81 56 68 38Q66 52 57 68Z", color) +
      line("M52 31Q40 41 40 55", trim, 5),
    waves:
      p(
        "M40 81C13 51 32 23 55 26C76-3 107 28 117 17Q131 39 108 44Q94 48 80 38Q78 52 60 57L58 79Z",
        color,
      ) + line("M36 48Q38 35 56 34Q63 19 78 24", milk, 1.2),
    braids:
      p(
        "M36 76Q25 23 77 20Q118 15 120 55Q96 48 87 31Q77 57 60 58L59 79Z",
        color,
      ) + line("M83 29Q74 45 56 48M92 29Q99 40 112 42", milk, 1.3),
    mullet: p(
      "M42 73Q19 60 37 54L22 40L46 43L33 24L57 32L56 11L76 26L92 8L95 22L118 12L113 32L133 29L114 46L73 41L60 56L58 80Z",
      color,
    ),
    scarf:
      p("M36 79Q20 26 76 16Q112 9 123 48Q82 38 64 53L58 75Z", color) +
      p("M33 70Q36 11 93 19L110 31Q53 23 44 74Z", trim) +
      line("M40 59Q51 28 86 25", milk, 2),
  };
  return [back[cut] ?? "", front[cut]];
}

export function studio(r: Dice, t: Traits) {
  const trait = (key: keyof typeof studioOptions) =>
    pick(r, t, key, studioOptions[key]);
  const skin =
    pigments[
      studioOptions.tone.indexOf(
        trait("tone") as (typeof studioOptions.tone)[number],
      )
    ];
  const hair = manes[r("mane", manes.length)];
  const fabric = fabrics[r("cloth", fabrics.length)];
  const cut = pickHair(r, t, studioOptions.hair, {
    feminine: ["bob", "puff", "bun", "waves", "braids", "scarf"],
    masculine: ["sweep", "curls", "crop", "mullet"],
  });
  const [back, front] = hairdo(cut, hair, fabric[1]);
  const ear = dot(52, 76, 11, skin) + line("M46 76Q47 68 55 75L52 79");
  const jewel =
    t.jewelry ??
    (t.gender === "feminine"
      ? trait("jewelry")
      : t.gender === "masculine"
        ? r("ear", 4) === 0
          ? "stud"
          : "none"
        : r("ear", 3)
          ? trait("jewelry")
          : "none");
  const gems: Traits = {
    none: "",
    hoop: oval(51, 92, 8, 10, "none", 2.4, "#ffe455"),
    stud: dot(52, 84, 3, milk),
    star: dot(52, 84, 2.5, milk) + glint(52, 94, 1, "#ffdf30"),
  };
  const face = p(
    "M52 72C50 44 66 23 90 27Q116 29 118 55L120 79Q121 108 97 109Q70 108 55 85Z",
    skin,
  );
  const brow = r("brow", 4) - 2;
  const eyes = blink(
    g(
      `translate(0 ${brow})`,
      line("M73 57Q80 54 86 56M105 55Q110 53 115 55", ink, 3.2),
    ) +
      (r("eyes", 5) === 0
        ? line("M76 64Q82 70 87 64M106 63Q111 68 115 62", ink, 2.3)
        : oval(83, 66, 2.55, 3.6, ink) + oval(111, 64, 2.3, 3.4, ink)),
  );
  const nose = line("M98 63L105 78L98 80", ink, 1.8);
  const mouth: Traits = {
    smile: line("M86 87Q95 98 105 87", ink, 2.1),
    grin: p("M82 85Q95 90 109 84Q104 104 87 93Z", milk),
    laugh:
      p("M85 86Q96 90 106 85Q105 97 96 98Q88 97 85 86", ink) +
      p("M90 94Q94 90 102 94Q96 102 90 94", "#ff6d71"),
    calm: line("M89 90L100 89", ink, 2.2),
    smirk: line("M88 90Q101 93 107 84M104 83L109 85", ink, 2),
  };
  const glasses = t.glasses ?? (r("frames", 5) < 2 ? trait("glasses") : "none");
  const specs: Traits = {
    none: "",
    round:
      dot(82, 66, 14, "#ffffff16", 2.1, ink) +
      dot(112, 64, 12, "#ffffff16", 2.1, ink) +
      line("M96 64L100 63M68 65L54 69", ink, 2),
    cat:
      p(
        "M64 59L94 62Q95 79 79 77Q69 75 64 59ZM102 61L125 55Q124 75 111 75Q101 75 102 61Z",
        ink,
      ) +
      line("M93 64L103 63M68 65L53 70", ink, 3) +
      line("M73 64L77 69M110 64L114 69", milk, 1.3),
    shades:
      p(
        "M61 59L124 55L123 67Q115 78 103 71L98 65Q92 79 72 74L65 63L52 70L48 68Z",
        ink,
      ) + line("M72 63L78 69M79 62L85 68M107 61L112 66", milk, 1.3),
  };
  const blush =
    oval(75, 78, 8, 4, "#ff536566") +
    oval(115, 76, 4, 3, "#ff536566") +
    (r("freckles", 3) === 0
      ? dot(71, 77, 1.1, ink) + dot(76, 80, 1, ink) + dot(80, 76, 1.1, ink)
      : "");
  const head = (contents: string) =>
    g(`rotate(${r("angle", 19) - 9} 74 86)`, contents);
  const figure =
    head(back) +
    clothes(trait("outfit"), skin, fabric) +
    head(
      face +
        front +
        ear +
        blush +
        eyes +
        nose +
        mouth[trait("mouth")] +
        specs[glasses] +
        gems[jewel],
    );
  return r("direction", 2) ? figure : g("translate(160 0) scale(-1 1)", figure);
}
