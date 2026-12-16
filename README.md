<div align="center">

<img src="app/icon.svg" width="72" alt="Inkfolk logo" />

# Inkfolk

**Six portrait styles for every name or ID.**<br/>
Create consistent SVG and PNG avatars for your apps.

**[Try it live → ink-folk.vercel.app](https://ink-folk.vercel.app)**

<img src="docs/media/portraits.svg" width="720" alt="The same seed with feminine and masculine presets in Folks, Ink, Studio, Clay, Doodle and Pop" />

<sub>Folks · Ink · Studio · Clay · Doodle · Pop</sub>

<br/><br/>

<a href="docs/media/inkfolk-launch.mp4"><img src="docs/media/preview.gif" width="720" alt="Inkfolk in 20 seconds" /></a>

<sub>Click the preview to watch the full video with sound.</sub>

</div>

---

## Why Inkfolk

- **Same settings, same face.** Generate a portrait from a stable ID without storing an image.
- **Six styles.** Try colorful Folks, monochrome Ink, fashion portraits in Studio, sculpted Clay, loose Doodle drawings and halftone Pop prints.
- **One renderer everywhere.** The site, the HTTP API, the JS library and the MCP server all draw the same face.
- **Offline npm package.** Generate SVGs in the browser or Node.js. React support is optional.

The homepage estimates 665,638,656 combinations from the available traits, colors and drawing variations. Some combinations look alike. Select the number to see the breakdown. Gender filters automatic choices and adds no multiplier.

## Quick start

Needs Node.js 22.18 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 and type a name, or skip setup and use [ink-folk.vercel.app](https://ink-folk.vercel.app).

| Page | What it does |
| --- | --- |
| `/` | Try a name and compare all six styles |
| `/gallery` | Filter by name, style and gender |
| `/playground` | Tweak hair, glasses, colors, motion and export |
| `/showcase` | Try your avatar in a profile, team list, chat and task list at different sizes |
| `/styles` | Compare styles and explore their options and license |
| `/docs` | API parameters, code samples and MCP setup |

## Use it in HTML

```html
<img src="https://ink-folk.vercel.app/api/v1/folk/svg?seed=Nora" width="64" height="64" alt="Nora" />
```

<img src="https://ink-folk.vercel.app/api/v1/folk/svg?seed=Nora" width="48" alt="Nora" /> <img src="https://ink-folk.vercel.app/api/v1/ink/svg?seed=Nora" width="48" alt="Nora in Ink" /> ← `Nora` in Folks and Ink.

```
/api/v1/{style}/{format}?seed=...
```

| Param | Values |
| --- | --- |
| `style` | `folk`, `ink`, `studio`, `clay`, `doodle`, `pop` |
| `format` | `svg`, `png`, `json` |
| `seed` | a name or ID of 1–128 characters |
| `gender` | `feminine`, `masculine` (leave out for any) |
| `shape` | `circle`, `rounded`, `square` |
| traits | for example `hair=bun`, `glasses=round` (full list at `/api/styles`) |

SVGs can animate and respect reduced motion. Add `download=1` to download the file.

Every style supports the same optional gender preset. Use `?seed=user-42&gender=feminine` or `?seed=user-42&gender=masculine`. Omit gender to allow the full range of automatic choices. Inkfolk never infers gender from a name. A manually selected hairstyle takes precedence.

Use an opaque user ID for public URLs. The v1 regression tests check previously generated portraits for unexpected changes.

## npm package

Install [inkfolk from npm](https://www.npmjs.com/package/inkfolk) in your project.

```sh
npm install inkfolk
```

```js
import { createAvatar, createAvatarDataUri } from "inkfolk";

const options = {
  style: "studio",
  seed: "team-3",
  traits: { gender: "masculine", glasses: "round" }
};
const svg = createAvatar(options);
const src = createAvatarDataUri(options);
```

With React 18 or later, import the optional component.

```tsx
import { Avatar } from "inkfolk/react";

export function Profile() {
  return (
    <Avatar variant="clay" seed="team-3" size={64} alt="Profile"
      traits={{ gender: "feminine", eyes: "happy" }} />
  );
}
```

See the [package guide](packages/avatars/README.md) for CommonJS, TypeScript and trait options.

## Use it from your AI assistant (MCP)

Connect your client to the hosted endpoint or your own deployment.

```toml
[mcp_servers.inkfolk]
url = "https://ink-folk.vercel.app/api/mcp"
```

You can also run the MCP server locally over stdio.

```json
{
  "mcpServers": {
    "inkfolk": { "command": "node", "args": ["/absolute/path/to/Inkfolk/server/mcp.mjs"] }
  }
}
```

| Tool | Does |
| --- | --- |
| `list_styles` | Lists styles with previews and licenses |
| `get_style_options` | Lists the traits a style supports |
| `build_avatar_url` | Builds an image URL for a seed |
| `generate_avatar` | Returns one SVG or PNG |
| `generate_avatar_set` | Returns up to 12 SVGs at once |

> The `/api/mcp` endpoint has no auth. Each IP address gets 60 calls a minute per server instance, then a 429 response. Add a firewall rule for a stricter shared limit.

## Development

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The style registry in `lib/styles.ts` connects the drawings in `lib/illustrations.ts`, `lib/studio.ts`, `lib/clay.ts` and `lib/doodle.ts` to the generator in `lib/generate.ts`. Use `npm run library` to build a local npm archive in `public/`. The build and test scripts both refresh it. To run the HTTP tests, start the production server on port 3217 and run `node --test tests/live.mjs`.

## License

All six styles are Inkfolk artwork under the MIT license. See [LICENSE](LICENSE).

<div align="center"><sub>If Inkfolk made you smile, a ⭐ helps a lot.</sub></div>
