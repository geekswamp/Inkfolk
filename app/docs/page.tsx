"use client";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CopyButton, Site, Snippets, useOrigin } from "@/components/site";
import { avatarPath } from "@/lib/generate";

const fields = [
  ["seed", "A stable name or ID up to 128 characters. Defaults to Alex."],
  ["size", "Width and height in pixels, from 16 to 2048. Defaults to 512."],
  ["shape", "circle, rounded or square"],
  [
    "background",
    "A six-digit hex color like %23FFDE8A. Some styles also allow transparent.",
  ],
  ["scale", "Zoom from 50 to 150 percent. Defaults to 100."],
  ["rotate", "An angle between −180 and 180 degrees"],
  ["flip", "Use true to mirror horizontally."],
  [
    "motion",
    "Animated styles move by default. Use false for a still SVG. PNGs are always still.",
  ],
  ["download", "Use 1 to download the image as a file."],
];
export default function Guide() {
  const origin = useOrigin();
  const settings = {
    style: "folk",
    seed: "Nora",
    traits: { glasses: "round" },
  };
  const url = origin + avatarPath(settings);
  const config = `codex mcp add oddfolk --url ${origin}/api/mcp`;
  return (
    <Site settings={settings}>
      <div className="wide inner-page guide">
        <aside>
          <strong>Developer guide</strong>
          <a href="#start">Quick start</a>
          <a href="#api">HTTP API</a>
          <a href="#javascript">JavaScript</a>
          <a href="#mcp">MCP server</a>
          <a href="#credits">Licenses</a>
        </aside>
        <article>
          <h1 id="start">Your first avatar</h1>
          <p>
            Choose a <Link href="/styles">style</Link> and a stable seed for
            each user. The same settings produce the same SVG everywhere. Use an
            opaque ID when sharing URLs.
          </p>
          <Snippets options={settings} />
          <div className="row-actions">
            <Link
              className="act primary"
              href="/playground?style=folk&seed=Nora&glasses=round"
            >
              Open playground <ArrowRight size={17} />
            </Link>
            <a href={url} rel="noreferrer" target="_blank">
              See the image <ArrowRight size={16} />
            </a>
          </div>
          <section id="api">
            <h2>HTTP API</h2>
            <p>
              Send a GET request to{" "}
              <code>/api/v1/&#123;style&#125;/&#123;format&#125;</code>. Use{" "}
              <code>svg</code> for a vector image, <code>png</code> for a
              bitmap, or <code>json</code> for settings and links. Find style
              IDs and allowed options in the{" "}
              <a href="/api/styles">style manifest</a>.
            </p>
            <pre>
              {origin}/api/v1/ink/png?seed=Kai&amp;size=128&amp;glasses=round
            </pre>
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Accepted values</th>
                </tr>
              </thead>
              <tbody>
                {fields.map(([k, v]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Style options go directly into the query string. Unknown options
              return HTTP 400. On a local server, these links work only while
              the server is running. Use your own deployed origin for public
              links.
            </p>
          </section>
          <section id="javascript">
            <h2>JavaScript library</h2>
            <p>
              Install the local tarball in your app. It contains the SVG
              renderer, the styles and TypeScript declarations. No network
              access is needed to render avatars.
            </p>
            <a
              className="act secondary"
              href="/oddfolk-avatars-1.0.0.tgz"
              download
            >
              <Download size={17} />
              Download package
            </a>
            <pre>npm install ./oddfolk-avatars-1.0.0.tgz</pre>
            <pre>{`import { createAvatar } from "@oddfolk/avatars";

const svg = createAvatar({
  style: "folk",
  seed: "Nora",
  traits: { glasses: "round" }
});

const src = "data:image/svg+xml," + encodeURIComponent(svg);`}</pre>
            <p>
              Use the resulting <code>src</code> as an image URL. Style-specific
              options belong in <code>traits</code>. For React, use{" "}
              <code>{'<img src={src} alt="Profile" />'}</code>.
            </p>
          </section>
          <section id="mcp">
            <h2>MCP server</h2>
            <p>
              Connect an assistant to the running app over Streamable HTTP at{" "}
              <code>{origin}/api/mcp</code>. Use Connect MCP in the header to
              test the endpoint or copy the server configuration.
            </p>
            <h3>Codex</h3>
            <pre>{config}</pre>
            <CopyButton label="Copy command" value={config} />
            <h3>Local stdio</h3>
            <p>
              Run <code>node server/mcp.mjs</code> in the project folder or
              configure your client with the absolute script path. Set{" "}
              <code>ODDFOLK_ORIGIN</code> if you need absolute links. The stdio
              renderer works without the web app.
            </p>
            <h3>Try a prompt</h3>
            <p>
              “Find a portrait style. Make three matching team avatars for Ada,
              Lin, and Sam. Use round glasses and return the SVG files.”
            </p>
            <p>
              Discover styles with <code>list_styles</code> and{" "}
              <code>get_style_options</code>. Use <code>build_avatar_url</code>{" "}
              for links, <code>generate_avatar</code> for SVG or PNG and{" "}
              <code>generate_avatar_set</code> for up to 12 SVGs.
            </p>
          </section>
          <section id="credits">
            <h2>Licenses</h2>
            <p>
              Folks and Ink are original Inkfolk artwork, released under the{" "}
              <a href="/license.txt">MIT license</a>. Seeds are hashed with a
              helper from the Winkfold library by Aditya (adityakodez), also
              MIT. Keep the license and notices with redistributed copies.
            </p>
          </section>
        </article>
      </div>
    </Site>
  );
}
