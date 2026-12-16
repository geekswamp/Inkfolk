# Inkfolk

Generate a consistent SVG portrait from a name or ID. Choose from **Folks, Ink, Studio, Clay, Doodle and Pop**. The renderer runs offline in browsers and Node.js with no runtime dependencies. The package includes TypeScript declarations, ES modules and CommonJS.

[Try the playground](https://ink-folk.vercel.app/playground) · [Compare styles](https://ink-folk.vercel.app/styles) · [Source](https://github.com/mdanassaif/Inkfolk)

## Install

```sh
npm install inkfolk
```

## JavaScript

```js
import { createAvatar, createAvatarDataUri } from "inkfolk";

const person = {
  seed: "user-412",
  style: "studio",
  size: 96,
  traits: { gender: "masculine", glasses: "round" }
};
const svg = createAvatar(person);          // standalone SVG markup
const src = createAvatarDataUri(person);   // ready for an image src
```

CommonJS users can use `const { createAvatar } = require("inkfolk")`.
Choose a stable opaque ID for each user. No fonts, network calls or browser APIs are needed.

## React

React 18 or later is an optional peer. The component supports server rendering and accepts regular image attributes. Use `variant` for the avatar style, leaving `style` available for CSS.

```tsx
import { Avatar } from "inkfolk/react";

export function Profile() {
  return (
    <Avatar
      variant="doodle"
      seed="user-412"
      size={48}
      alt="Mia"
      traits={{ gender: "feminine", prop: "peace" }}
    />
  );
}
```

The component defaults to Folks at 64 pixels with an empty alt attribute. Set descriptive alt text when the image conveys information.

## Styles and options

In every style, set `traits.gender` to `"feminine"` or `"masculine"` to guide automatic choices like hair. Omit it to allow any appearance. Inkfolk does not infer gender from names. Explicit traits always take priority.

| Style ID | Example traits |
| --- | --- |
| `folk`, `ink` | `{ hair: "bun", glasses: "round" }` |
| `studio` | `{ outfit: "bloom", jewelry: "star" }` |
| `clay` | `{ hair: "puffs", eyes: "happy" }` |
| `doodle` | `{ prop: "coffee", hair: "beret" }` |
| `pop` | `{ texture: "dots", earrings: "hoops" }` |

Pass a `seed` of 1–128 characters and a `style` to the core generator. Optional settings include `size` (16–2048, default 512), `shape` (circle, rounded or square), `background` (#RRGGBB or transparent), `scale` (50–150), `rotate` (−180 to 180), `flip` and `motion`. Motion is on by default and respects reduced motion. Invalid settings throw.

```ts
import { getStyle, styles, type AvatarOptions } from "inkfolk";

const portrait = {
  style: "clay", seed: "team-3", motion: false, traits: { eyes: "happy" }
} satisfies AvatarOptions;
console.log(getStyle(portrait.style).options, styles.length);
```

Use `getStyle(id).options` for every supported trait and `compatibleTraits(id, traits)` when switching styles. `avatarPath(settings, format)`, `playPath(settings)` and `showcasePath(settings)` return relative URLs for an Inkfolk server.

## License

MIT. Keep the included license with redistributed copies.
