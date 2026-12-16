// Soft toy portraits. Each part has a local light source, shadow and highlight
// so the same SVG can be rendered at icon or print size without bitmap filters.
import {
  blink,
  dot,
  genders,
  pickHair,
  g,
  oval,
  p,
  pick,
  rect,
  reflect,
  repeat,
  type Dice,
  type Traits,
} from "./illustrations.ts";

const tones = {
  ivory: "#ffdcc5",
  sand: "#ffc6a0",
  honey: "#ee975e",
  toffee: "#ce7855",
  cocoa: "#984f3c",
  mocha: "#743f38",
  peach: "#ffb494",
};
export const clayOptions = {
  gender: genders,
  hair: [
    "swirl",
    "puffs",
    "bob",
    "beanie",
    "curls",
    "wave",
    "sprout",
    "bun",
    "crop",
  ],
  eyes: ["bright", "happy", "wink", "sleepy", "curious"],
  mouth: ["smile", "laugh", "tiny", "wow", "grin"],
  outfit: ["jumper", "overalls", "hoodie", "polo"],
  extra: ["none", "specs", "freckles", "headphones", "studs"],
  tone: Object.keys(tones) as (keyof typeof tones)[],
} as const;
export const clayPaper = [
  "#ffe1a1",
  "#ffb695",
  "#c1c7ff",
  "#8edcd1",
  "#ffc5db",
  "#d4bbff",
  "#a1daff",
  "#dbe999",
];
const hairColors = [
  "#392638",
  "#62312b",
  "#e16932",
  "#242037",
  "#fe98ac",
  "#ffb737",
  "#834bc5",
  "#33344c",
  "#39232a",
];
const dyes = [
  "#ff614d",
  "#4756ec",
  "#168e8d",
  "#ffb500",
  "#fa72aa",
  "#8755ec",
  "#3f8ee9",
  "#fc6434",
];
export const clayVariations = {
  hairColor: hairColors.length,
  shirtColor: dyes.length,
};
const espresso = "#321b24";
const cream = "#fff9ee";

function mix(a: string, b: string, t: number) {
  return (
    "#" +
    [1, 3, 5]
      .map((i) => {
        const channel = (s: string) => parseInt(s.slice(i, i + 2), 16);
        return Math.round(channel(a) * (1 - t) + channel(b) * t)
          .toString(16)
          .padStart(2, "0");
      })
      .join("")
  );
}

export function clay(r: Dice, t: Traits, id: string) {
  const trait = (key: keyof typeof clayOptions) =>
    pick(r, t, key, clayOptions[key]);
  const tone = tones[trait("tone") as keyof typeof tones];
  const mane = hairColors[r("locks", hairColors.length)];
  const dye = dyes[r("clothes", dyes.length)];
  const accent = ["#fff0cc", "#ffce39", "#fffaf3", "#ff99b7", "#443965"][
    r("trim", 5)
  ];
  const hair = pickHair(r, t, clayOptions.hair, {
    feminine: ["puffs", "bob", "wave", "bun"],
    masculine: ["swirl", "beanie", "curls", "sprout", "crop"],
  });
  const eyes = trait("eyes");
  const extra = t.extra ?? (r("extras", 3) ? trait("extra") : "none");
  const defs: string[] = [];
  const url = (name: string) => `url(#${id}${name})`;
  function material(
    name: string,
    color: string,
    shine = 0.42,
    cx = 32,
    cy = 20,
  ) {
    const values = [
      [0, mix(color, "#fff9ee", shine)],
      [0.48, color],
      [0.82, mix(color, "#4c1423", 0.27)],
      [1, mix(color, "#29162f", 0.52)],
    ];
    defs.push(
      `<radialGradient id="${id}${name}" cx="${cx}%" cy="${cy}%" r="85%">${values.map(([at, c]) => `<stop offset="${at}" stop-color="${c}"/>`).join("")}</radialGradient>`,
    );
    return url(name);
  }
  const skin = material("skin", tone, 0.35, 34, 22);
  const nose = material("nose", mix(tone, "#ff6f58", 0.21));
  const lock = material("hair", mane, 0.25);
  const hat = material("cap", accent, 0.54);
  const cloth = material("tee", dye, 0.42, 33, 34);
  const brow = mix(mane, espresso, 0.85);
  const dark = mix(mane, espresso, 0.36);
  const shadow = "#44152748";
  defs.push(
    `<radialGradient id="${id}cheek"><stop stop-color="#ff5552" stop-opacity=".58"/><stop offset="1" stop-color="#ff6351" stop-opacity="0"/></radialGradient>`,
  );
  const shadowLine = (d: string, width = 3) => p(d, "none", width, shadow);
  const seam = (d: string, color: string, width = 3) =>
    p(d, "none", width, color);
  const torso =
    p("M10 175Q13 123 65 123H95Q146 123 150 175Z", cloth) +
    oval(80, 132, 21, 8, shadow) +
    rect(65, 100, 30, 36, mix(tone, "#552034", 0.27), 12);
  const clothes: Traits = {
    jumper:
      seam("M58 128Q78 151 102 128", cloth, 7) +
      shadowLine("M60 134Q80 152 100 134", 1.3),
    overalls:
      rect(35, 141, 90, 40, hat, 11) +
      reflect(
        seam("M43 131L47 149", hat, 14) +
          dot(47, 149, 5, shadow) +
          dot(47, 147, 4, cloth),
      ),
    polo:
      reflect(p("M61 119L80 136L65 151L45 127Z", hat)) +
      shadowLine("M80 138V163", 2) +
      dot(86, 146, 3, hat) +
      dot(86, 156, 3, hat),
    hoodie: reflect(
      g("rotate(24 56 130)", oval(56, 130, 30, 14, cloth)) +
        seam("M64 137V162", cream, 3.5) +
        rect(60.5, 151, 7, 9, hat, 3),
    ),
  };
  const back: Traits = {
    puffs: dot(36, 41, 26, lock) + dot(122, 36, 27, lock),
    bob: rect(26, 24, 108, 104, dark, 39) + reflect(oval(34, 84, 14, 38, lock)),
    bun: oval(85, 24, 27, 20, lock) + oval(85, 37, 25, 8, hat),
    curls: oval(80, 57, 52, 43, dark),
  };
  const ears = reflect(oval(36, 85, 12, 14, skin) + oval(36, 86, 6, 8, shadow));
  const cheeks = reflect(oval(53, 94, 14, 11, url("cheek")));
  const face = oval(80, 77, 46, 49, skin);
  const freckles = reflect(
    dot(50, 89, 1.65, "#6e2a33a0") +
      dot(55, 93, 1.52, "#6e2a33a0") +
      dot(60, 89, 1.25, "#6e2a33a0"),
  );
  function eye(x: number) {
    if (eyes === "happy" || (eyes === "wink" && x > 80))
      return seam(`M${x - 6} 81q6-11 12 0`, espresso, 3.8);
    if (eyes === "sleepy") return seam(`M${x - 6} 78q6 9 12 0`, espresso, 3.8);
    const shift = eyes === "curious" ? 2 : 0;
    return (
      oval(x, 80, 6, 8, "#ffffff40") +
      oval(x, 79, 5.9, 8, "#461e3555") +
      oval(x + shift, 78, 5.3, 7.3, "#271323") +
      dot(x - 1.4 + shift, 75, 1.85, cream) +
      dot(x + 2 + shift, 81, 0.85, "#ffffff9e")
    );
  }
  const brows = reflect(
    shadowLine("M52 66Q59 62 65 65", 4) + seam("M52 65Q59 60 65 64", brow, 4),
  );
  const mouth: Traits = {
    smile:
      seam("M69 102Q80 117 91 102", "#ffffff47", 4.6) +
      seam("M69 101Q80 115 91 101", espresso, 3.6),
    laugh:
      p(
        "M68 100Q68 98 72 99Q80 101 89 99Q93 98 92 102C91 117 69 117 68 100",
        espresso,
      ) + p("M73 109Q80 103 87 109Q81 117 73 109", "#ff7775"),
    tiny: seam("M75 104Q80 109 85 104", espresso, 3.4),
    wow: oval(80, 106, 6.2, 7.2, espresso) + oval(80, 109, 3.7, 2.5, "#f97772"),
    grin: p(
      "M67 100Q81 103 93 100Q91 111 80 111Q70 111 67 100",
      cream,
      1.4,
      espresso,
    ),
  };
  const features =
    cheeks +
    (extra === "freckles" ? freckles : "") +
    brows +
    blink(eye(60) + eye(100)) +
    oval(80, 92, 7.8, 5.6, shadow) +
    oval(80, 89, 7.6, 6.8, nose) +
    mouth[trait("mouth")];
  const hairbase = p("M34 82C18 8 134 0 126 81L116 60Q80 42 45 60Z", lock);
  const wave = g("rotate(-22 76 39)", oval(76, 39, 38, 18, lock));
  const fringe: Traits = {
    swirl:
      hairbase +
      g("rotate(25 103 42)", oval(103, 42, 23, 15, lock)) +
      wave +
      p("M51 35C54 12 79 23 87 7C101 24 78 41 51 35", lock),
    puffs:
      hairbase +
      reflect(g("rotate(-23 58 43)", oval(58, 43, 25, 12, lock))) +
      dot(80, 38, 10, lock),
    bob:
      hairbase +
      repeat(5, (i) =>
        rect(
          34 + i * 18,
          [29, 22, 19, 22, 29][i],
          20,
          [32, 39, 42, 39, 32][i],
          lock,
          10,
        ),
      ),
    beanie:
      p("M29 56C25-4 134-9 131 57Z", cloth) +
      dot(81, 15, 11, hat) +
      rect(24, 39, 112, 23, cloth, 11) +
      repeat(12, (i) => seam(`M${36 + i * 8} 47v8`, "#ffffff39", 3)),
    curls:
      repeat(7, (i) =>
        dot(
          34 + i * 15,
          [54, 40, 30, 26, 30, 40, 54][i],
          13 + r("coil" + i, 5),
          lock,
        ),
      ) +
      repeat(5, (i) =>
        dot(45 + i * 17, [47, 41, 39, 41, 47][i], 11 + r("curl" + i, 6), lock),
      ),
    wave: hairbase + wave + g("rotate(22 103 40)", oval(103, 40, 24, 17, lock)),
    sprout:
      g("rotate(36 85 26)", oval(85, 26, 10, 20, lock)) +
      g("rotate(-40 71 28)", oval(71, 28, 10, 17, lock)),
    bun: hairbase + g("rotate(15 78 37)", oval(78, 37, 41, 15, lock)),
    crop:
      hairbase +
      repeat(6, (i) => dot(42 + i * 15, [46, 38, 33, 33, 38, 46][i], 13, lock)),
  };
  const extras: Traits = {
    none: "",
    freckles: "",
    studs: reflect(dot(34, 96, 5.5, hat)),
    specs:
      reflect(
        dot(60, 81, 17, "#ffffff14", 3.6, dark) +
          seam("M48 75L53 70", "#ffffff99", 2.5) +
          seam("M43 80L34 76", dark, 4),
      ) + seam("M77 80Q80 78 83 80", dark, 3.5),
    headphones:
      seam("M26 83C16-1 144-1 134 83", espresso, 7) +
      seam("M26 83C16-3 144-3 134 83", dye, 4) +
      reflect(
        rect(22, 66, 18, 39, espresso, 9) +
          rect(15, 68, 20, 35, cloth, 10) +
          oval(21, 85, 4, 10, hat),
      ),
  };
  const head = ears + face + features + fringe[hair] + extras[extra];
  const tilt = (part: string) =>
    g(
      `rotate(${r("tilt", 13) - 6} 80 91) translate(80 0) scale(${(97 + r("width", 14)) / 100} 1) translate(-80 0)`,
      part,
    );
  return (
    "<defs>" +
    defs.join("") +
    "</defs>" +
    tilt(back[hair] ?? "") +
    torso +
    clothes[trait("outfit")] +
    tilt(head)
  );
}
