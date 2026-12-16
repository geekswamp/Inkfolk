import {
  folkVariations,
  inkVariations,
  printVariations,
  humanOptions,
  paper,
  portrait,
  printed,
  printOptions,
  type Dice,
  type Traits,
} from "./illustrations.ts";
import {
  studio,
  studioOptions,
  studioPaper,
  studioVariations,
} from "./studio.ts";
import { clay, clayOptions, clayPaper, clayVariations } from "./clay.ts";
import {
  doodle,
  doodleOptions,
  doodlePaper,
  doodleVariations,
} from "./doodle.ts";

type Collection = {
  name: string;
  category: string;
  description: string;
  options: Record<string, readonly string[]>;
  palette: readonly string[];
  variations: Record<string, number>;
  draw: (r: Dice, traits: Traits, id: string) => string;
};

// Keep metadata and drawing functions together. Only the serializable fields
// below are exposed through the API and MCP.
export const collections = {
  folk: {
    name: "Folks",
    category: "People",
    description: "Color portraits with playful expressions and accessories.",
    variations: folkVariations,
    options: humanOptions,
    palette: paper,
    draw: (r, t) => portrait(r, t),
  },
  ink: {
    name: "Ink",
    category: "People",
    description: "Black ink portraits on soft colored paper.",
    variations: inkVariations,
    options: humanOptions,
    palette: paper,
    draw: (r, t) => portrait(r, t, true),
  },
  studio: {
    name: "Studio",
    category: "People",
    description: "Bold silhouettes, statement glasses and patterned outfits.",
    variations: studioVariations,
    options: studioOptions,
    palette: studioPaper,
    draw: studio,
  },
  clay: {
    name: "Clay",
    category: "People",
    description: "Softly shaded toy portraits with sculpted hair.",
    variations: clayVariations,
    options: clayOptions,
    palette: clayPaper,
    draw: clay,
  },
  doodle: {
    name: "Doodle",
    category: "People",
    description: "Loose pen strokes, a splash of color and hand-drawn props.",
    variations: doodleVariations,
    options: doodleOptions,
    palette: doodlePaper,
    draw: doodle,
  },
  pop: {
    name: "Pop",
    category: "People",
    description: "Screen-printed faces with halftones and bright jewelry.",
    variations: printVariations,
    options: printOptions,
    palette: paper,
    draw: printed,
  },
} satisfies Record<string, Collection>;

export type StyleId = keyof typeof collections;
type OptionsFor<S extends StyleId> = (typeof collections)[S]["options"];
export type TraitsFor<S extends StyleId> = {
  [K in keyof OptionsFor<S>]?: OptionsFor<S>[K] extends readonly (infer V)[]
    ? V
    : never;
};

export const styleIds = Object.keys(collections) as StyleId[];
export const styles = styleIds.map((id) => {
  const {
    name,
    category,
    description,
    options,
    palette,
    variations,
  }: Collection = collections[id];
  // Estimate trait combinations, including built-in colors and seeded details.
  // Gender selects a subset. Export transforms and custom colors don't count.
  const counts = Object.fromEntries(
    Object.entries(options)
      .filter(([key]) => key !== "gender")
      .map(([key, values]) => [key, values.length]),
  );
  const combinations = Object.values({ ...counts, ...variations }).reduce(
    (n, factor) => n * factor,
    palette.length,
  );
  return {
    id,
    name,
    category,
    description,
    options,
    palette,
    combinations,
    author: "Inkfolk",
    license: "MIT",
    transparent: true,
    animated: true,
    backdrop: true,
  };
});

export const combinationCount = styles.reduce(
  (total, style) => total + style.combinations,
  0,
);

export function getStyle(id: string) {
  const entry = styles.find((s) => s.id === id);
  if (!entry)
    throw new Error("Unknown style. See /api/styles for available styles.");
  return entry;
}

// Retain compatible customizations like a smile when moving between styles.
// Drop incompatible values before drawing a preview or generating an API URL.
export function compatibleTraits(style: string, traits: Traits = {}): Traits {
  const { options } = getStyle(style);
  return Object.fromEntries(
    Object.entries(traits).filter(
      ([key, value]) =>
        Object.hasOwn(options, key) && options[key].includes(value),
    ),
  );
}
