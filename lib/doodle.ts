// Loose brush lines, a single spot color and a prop drawn in the foreground.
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

export const doodleOptions = {
  gender: genders,
  hair: [
    "quiff",
    "wavy",
    "pony",
    "tuft",
    "locs",
    "bob",
    "beret",
    "cap",
    "shag",
    "buns",
  ],
  outfit: ["stripe", "tee", "shirt", "check", "zip"],
  prop: ["peace", "coffee", "flower", "music", "sparkles", "none"],
  face: ["smile", "dreamy", "laugh", "wink", "calm", "surprise"],
  glasses: ["none", "round", "square", "shades"],
} as const;
export const doodlePaper = [
  "#e8e4ff",
  "#ffe7cb",
  "#ffdfeb",
  "#d9edf8",
  "#f2ecdf",
  "#def5df",
  "#fff0ae",
  "#f3ded1",
];
const spotColors = [
  "#6464ff",
  "#f65034",
  "#ffbc1a",
  "#27ba90",
  "#ff84b4",
  "#78adff",
];
export const doodleVariations = { spotColor: spotColors.length, cheeks: 2 };
const pen = "#19161c",
  page = "#fffdf5";
const mark = (d: string, w = 1.8, color = pen) => p(d, "none", w, color);
const fill = (d: string, c = page, w = 1.9) => p(d, c, w, pen);

function daisy(x: number, y: number, scale: number, color: string) {
  return g(
    `translate(${x} ${y}) scale(${scale})`,
    repeat(6, (i) =>
      g(`rotate(${i * 60})`, oval(0, -7, 3.8, 6, page, 1.5, pen)),
    ) + dot(0, 0, 4.2, color, 1.7, pen),
  );
}

function propArt(prop: string, color: string) {
  switch (prop) {
    case "peace":
      return (
        fill(
          "M16 171L24 139Q17 130 19 121C12 111 3 90 9 88C14 85 23 106 26 109C27 103 25 81 32 83Q37 84 35 112Q43 111 43 121Q49 127 41 140L39 166Z",
        ) +
        fill(
          "M20 118Q23 112 36 112Q44 112 42 120Q40 123 30 123Q21 127 20 118Z",
        ) +
        fill("M31 124Q42 116 45 125Q47 130 39 132Q30 135 31 124Z") +
        fill(
          "M22 110Q26 107 34 115Q40 122 34 123Q30 123 27 120Q32 128 26 135",
        ) +
        mark(
          "M16 98L18 102M31 96V99M21 76L17 70M28 74L30 66M38 78L44 72",
          1.6,
        ) +
        fill("M12 165L16 146L46 149L44 168", color) +
        mark("M22 152L21 160M29 153L28 159M36 154L35 160", 1.35)
      );
    case "coffee":
      return (
        mark("M23 99Q30 92 21 84T26 70M35 97Q41 89 35 84", 1.5) +
        fill("M13 109L20 151L46 149L48 106Z", color) +
        fill("M12 104L45 100L51 109L10 113Z") +
        mark("M26 121L26 124M34 120L34 123M26 129Q33 136 37 127", 1.8) +
        fill(
          "M12 164Q15 150 13 139C6 127 7 118 15 118C23 117 24 121 19 124C26 123 27 128 21 131C30 131 29 137 21 138L28 143C34 143 39 130 45 134Q51 139 40 148L36 166",
        ) +
        mark("M14 125L19 124M15 132L21 131", 1.25)
      );
    case "flower":
      return (
        mark("M39 156Q38 125 24 100", 2) +
        fill(
          "M37 138Q15 139 12 122Q29 120 37 138ZM35 129Q35 115 48 111Q50 124 35 129Z",
          color,
        ) +
        daisy(23, 92, 1.45, color) +
        fill(
          "M23 163L26 151Q24 144 36 141C40 140 43 143 39 146Q47 146 43 151Q49 153 42 158L40 165",
        ) +
        mark("M34 149L39 146M37 154L43 151", 1.4)
      );
    case "sparkles":
      return (
        glint(24, 78, 1.4, color) +
        glint(16, 100, 0.75, pen) +
        glint(135, 54, 1.5, color) +
        glint(146, 33, 0.7, pen)
      );
    case "music":
      return (
        mark(
          "M21 95L18 75L33 68L36 89M19 82L33 76M131 103L134 85L142 89",
          2.5,
        ) +
        oval(16, 96, 5.7, 4.5, pen) +
        oval(31, 90, 5.5, 4, pen) +
        oval(126, 103, 6, 4.5, pen)
      );
    default:
      return "";
  }
}

function locks(hair: string, color: string) {
  const rear: Traits = {
    pony:
      fill(
        "M82 40C120-12 163 34 141 67C125 92 157 92 146 109C117 131 111 86 101 75Z",
        pen,
      ) + mark("M116 35Q138 28 138 49M131 64Q121 85 137 94", 1.4, page),
    wavy:
      fill(
        "M46 37C27 48 30 56 37 69C19 79 34 101 42 98C38 115 73 122 85 105C97 130 147 114 129 91C149 81 133 60 122 53Q126 30 105 25Z",
        pen,
      ) + mark("M118 83Q137 93 123 102M40 91Q35 89 37 83", 1.4, page),
    locs: repeat(5, (i) =>
      mark(`M${91 + i * 6} 50q${i * 3} 25 ${-2 + i * 4} ${54 - i * 4}`, 8),
    ),
    bob: fill("M35 55L29 93Q66 110 128 90L119 49Q97 12 47 32Z", pen),
    buns:
      dot(46, 30, 17, pen) +
      dot(112, 25, 20, pen) +
      mark("M104 14Q114 9 121 18M36 28Q37 22 43 21", 1.5, page),
  };
  const front: Traits = {
    quiff:
      fill(
        "M39 46C22 47 18 23 43 25C58 25 67 8 85 21C107 9 129 45 105 65L96 68L87 40Q60 51 39 46",
        pen,
      ) + mark("M38 36Q57 38 69 29M102 32Q108 36 107 43", 1.5, page),
    wavy:
      fill(
        "M37 59Q19 35 40 26Q45 14 62 20Q74 5 94 18C120 11 128 47 107 63L95 70L92 48Q77 52 70 38Q62 58 45 48Z",
        pen,
      ) +
      mark(
        "M46 32Q48 25 56 30M75 25Q84 18 91 27M100 41Q107 47 102 54",
        1.4,
        page,
      ),
    pony:
      fill(
        "M39 53Q28 22 67 22Q121 13 111 66L98 70Q77 52 77 33Q66 52 39 53",
        pen,
      ) +
      mark("M83 29Q95 42 101 56", 1.4, page) +
      mark("M106 22Q117 24 120 32", 4, color),
    tuft: mark(
      "M68 32Q51 16 60 11C70 8 71 27 71 27Q81 5 86 14Q91 22 75 30M39 47L31 44M104 44L112 38",
      2,
    ),
    locs:
      repeat(9, (i) =>
        mark(
          `M${39 + i * 8} ${[37, 34, 31, 29, 28, 28, 30, 32, 35][i]}q${i - 5} 11 ${(i - 5) * 2} ${14 + (i % 3) * 3}`,
          9,
        ),
      ) +
      fill("M36 40Q58 2 101 26L114 56L98 67L82 36Z", pen) +
      mark("M51 31L49 38M68 25L67 32M95 31L99 39", 1.25, page),
    bob:
      fill(
        "M34 58Q27 18 72 19Q117 11 120 66L96 79L91 51L79 51L77 44L75 51L39 51Z",
        pen,
      ) + mark("M48 43Q49 31 61 28", 1.35, page),
    beret:
      fill("M36 50Q48 34 89 42L96 66L108 62Q118 11 53 30Z", pen) +
      fill(
        "M23 31C22 15 55 18 71 15Q75 5 81 7L79 15C118 9 137 36 111 45Q74 32 43 44Q25 44 23 31",
        color,
      ) +
      mark("M34 30Q36 25 46 25M89 21Q99 24 101 29", 1.5),
    cap:
      fill("M39 43L90 45L95 66L110 63Q119 24 69 26Z", pen) +
      fill("M37 40Q44 1 90 14Q111 20 116 49L40 42Z", color) +
      fill("M40 37Q8 30 7 40Q15 48 96 46Z") +
      mark("M74 14Q90 19 91 40M111 45L113 55", 1.4) +
      dot(73, 12, 3, pen),
    shag:
      fill(
        "M40 53L20 52L36 37L21 29L50 29L48 15L72 23L87 9L93 22L116 19L108 32L132 46L113 48L121 65L98 65L86 42L73 50L73 38L48 51L47 44Z",
        pen,
      ) + mark("M78 31L90 22M94 32L102 29", 1.6, page),
    buns:
      fill(
        "M36 54Q29 20 71 20Q113 15 115 60L97 74Q78 54 70 35Q62 53 36 54",
        pen,
      ) + mark("M66 30Q53 35 45 44M85 29Q101 34 102 47", 1.4, page),
  };
  return [rear[hair] ?? "", front[hair]];
}

export function doodle(r: Dice, t: Traits, id: string) {
  const trait = (key: keyof typeof doodleOptions) =>
    pick(r, t, key, doodleOptions[key]);
  const color = spotColors[r("spot", spotColors.length)];
  const prop = trait("prop"),
    face = trait("face");
  const cut = pickHair(r, t, doodleOptions.hair, {
    feminine: ["wavy", "pony", "bob", "beret", "buns"],
    masculine: ["quiff", "tuft", "locs", "cap", "shag"],
  });
  const [behind, front] = locks(cut, color);
  const torso = fill("M6 174Q13 122 66 113L97 111Q149 116 158 172Z");
  const outfits: Traits = {
    stripe: repeat(4, (i) =>
      mark(
        `M${[38, 26, 18, 14][i]} ${122 + 11 * i}q42 10 ${[91, 115, 130, 137][i]} -1`,
        5,
        i === 1 ? color : pen,
      ),
    ),
    tee: mark("M37 144L34 165M127 140L126 164") + daisy(109, 143, 0.91, color),
    shirt:
      fill(
        "M60 112L77 126L58 143L46 118ZM77 126L97 109L113 115L103 140Z",
        color,
      ) +
      mark("M77 126L73 163M116 143L136 141L137 159") +
      dot(82, 142, 2, pen) +
      dot(81, 154, 2, pen),
    check:
      repeat(3, (i) =>
        mark(
          `M${[29, 18, 12][i]} ${130 + i * 13}l${[108, 127, 139][i]} -4`,
          2.2,
          color,
        ),
      ) +
      repeat(7, (i) =>
        mark(
          `M${32 + i * 16} ${[126, 120, 116, 117, 114, 116, 125][i]}l3 44`,
          2.2,
          color,
        ),
      ),
    zip:
      fill("M12 171Q12 124 59 114L83 132L102 111Q154 118 156 170Z", color) +
      mark("M82 132L85 166M88 132L91 166M119 139L132 162M45 141L37 162") +
      fill("M77 134H91V144H78Z"),
  };
  const neck =
    fill("M66 91L66 111Q66 115 57 116Q67 135 99 113L95 109L92 77Z") +
    p("M66 103L89 91Q80 111 66 112Z", pen);
  const head = fill(
    "M39 51Q45 24 78 26Q111 29 104 68L99 81C94 108 51 119 42 93Q33 82 39 51Z",
  );
  const ear =
    fill("M95 68C108 48 125 72 106 81L97 82") +
    mark("M101 72Q108 63 109 71L104 75", 1.6);
  const happy = face === "dreamy" || face === "laugh";
  const eyes = blink(
    (happy ? mark("M43 65Q49 70 54 64") : oval(49, 65, 2.5, 3.8, pen)) +
      (happy || face === "wink"
        ? mark("M71 65Q76 70 82 64")
        : oval(76, 65, 2.7, 3.9, pen)),
  );
  const glasses = t.glasses ?? (r("specs", 3) ? "none" : trait("glasses"));
  const lens = glasses === "shades" ? pen : "none";
  const frames: Traits = {
    none: "",
    round:
      dot(48, 65, 12, "none", 2, pen) +
      dot(77, 65, 13, "none", 2, pen) +
      mark("M60 63L64 63M90 64L100 64"),
    square:
      fill(
        "M34 57L59 57L57 73Q46 78 36 72ZM65 57L90 57L88 73Q75 77 67 73Z",
        lens,
        2.4,
      ) + mark("M59 61H65M90 60L100 65", 2.3),
    shades:
      fill(
        "M32 58L96 58L99 64L91 62Q89 79 69 73L62 62L56 74Q37 78 32 58",
        pen,
      ) + mark("M41 66L44 62M45 68L50 62M72 66L76 62", 1.4, page),
  };
  const mouth: Traits = {
    smile: mark("M58 90Q70 98 78 86", 2),
    dreamy: mark("M62 91Q70 96 74 89"),
    wink: mark("M58 91Q72 96 77 86M75 85L80 87", 2),
    laugh:
      fill("M56 88Q69 91 79 85Q77 100 62 97Z", pen) +
      mark("M62 94Q68 90 74 94", 1.8, color),
    calm: mark("M61 92L72 90", 2),
    surprise: oval(66, 92, 4.5, 5, pen),
  };
  const accent = r("cheeks", 2)
    ? mark("M43 76L41 80M48 76L46 80M79 76L77 80M84 76L82 80M89 76L87 80", 1.5)
    : oval(81, 78, 8, 4, color) + oval(44, 78, 5, 3.3, color);
  const headphones =
    prop === "music"
      ? mark("M42 46Q53 6 89 20Q108 24 106 63", 6) +
        oval(105, 72, 13, 16, color, 2.4, pen) +
        oval(108, 72, 8, 12, page, 2, pen) +
        mark("M105 88C114 106 134 110 121 161", 2)
      : "";
  const rotate = (part: string) =>
    g(`rotate(${r("tilt", 19) - 9} 75 83)`, part);
  const outfit = trait("outfit");
  const fabric = ["check", "stripe"].includes(outfit)
    ? `<defs><clipPath id="${id}shirt">${torso}</clipPath></defs><g clip-path="url(#${id}shirt)">${outfits[outfit]}</g>`
    : outfits[outfit];
  const result =
    rotate(behind) +
    torso +
    fabric +
    neck +
    rotate(
      head +
        front +
        ear +
        mark("M43 57L52 55M72 55Q78 54 82 57", 2.6) +
        eyes +
        mark("M59 64Q58 70 52 78Q51 82 60 82", 2) +
        accent +
        mouth[face] +
        frames[glasses] +
        headphones,
    ) +
    propArt(prop, color);
  return r("side", 2) ? result : g("translate(160 0) scale(-1 1)", result);
}
