"use client";
import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { Graphic } from "./site";
import Stars from "./stars";
import { examples, stylesPath } from "@/lib/gallery";
import { GenderSwitch } from "./avatar-controls";
import { McpMark, Modal } from "./ui";
import { packageName } from "@/lib/package-info";
import {
  playPath,
  styles,
  combinationCount as TOTAL,
  type Settings,
  type Gender,
} from "@/lib/generate";

const COLUMNS = 14;
const ROWS = 14;
const columns: Settings[][] = Array.from({ length: COLUMNS }, (_, c) =>
  Array.from({ length: ROWS }, (_, r) => ({
    style:
      styles[
        (c * 5 + r + Math.floor(c / 4) * 2 + Math.floor(r / 3) * 2) %
          styles.length
      ].id,
    seed: examples[(c * ROWS + r) % examples.length] + " " + c,
    shape: "square",
    motion: false,
  })),
);
const links = [
  ["Gallery", "/gallery"],
  ["Showcase", "/showcase"],
  ["Playground", "/playground"],
  ["Styles", "/styles"],
  ["Docs", "/docs"],
];

const Wall = memo(function Wall() {
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = wall.current!;
    const cols = Array.from(element.children) as HTMLElement[];
    const fine = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let x = 0;
    let y = 0;

    // Read the wall once, then let CSS ease each column towards its target.
    function update() {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const position = ((x - bounds.left) / bounds.width) * COLUMNS - 0.5;
      const offset = (0.5 - (y - bounds.top) / bounds.height) * 54;
      cols.forEach((col, index) => {
        const distance = (position - index) / 2.7;
        const weight = 0.25 + 0.75 * Math.exp(-distance * distance);
        col.style.translate = `0 ${(weight * offset).toFixed(2)}px`;
      });
    }
    function move(event: PointerEvent) {
      if (!fine.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const col of cols) col.style.removeProperty("translate");
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    fine.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      fine.removeEventListener("change", reset);
    };
  }, []);
  return (
    <div className="hero-wall" aria-hidden="true" ref={wall}>
      {columns.map((column, c) => (
        <div
          key={c}
          className="hero-col"
          style={{ "--column": c } as CSSProperties}
        >
          {column.map((options) => (
            <div className="hero-tile" key={options.seed}>
              <Graphic options={options} lazy />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
});

function Count() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setValue(TOTAL));
      return () => cancelAnimationFrame(frame);
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1800);
      setValue(Math.round(TOTAL * (1 - Math.pow(2, -10 * t))));
      if (t < 1) frame = requestAnimationFrame(step);
      else setValue(TOTAL);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <b className="hero-count" aria-label={TOTAL.toLocaleString("en-US")}>
      {value.toLocaleString("en-US")}
    </b>
  );
}

const installCommand = `npm install ${packageName}`;
function Install() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 1700);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      title={status || "Copy command"}
      aria-label={status || `Copy ${installCommand}`}
    >
      <code>{installCommand}</code>
      {status === "Copied" ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}

export default function Hero({
  name,
  setName,
  onGo,
}: {
  name: string;
  setName: (value: string) => void;
  onGo: (gender: Gender | "") => void;
}) {
  const seed = name.trim();
  const [gender, setGender] = useState<Gender | "">("");
  const traits = gender ? { gender } : undefined;
  const [showCount, setShowCount] = useState(false);
  return (
    <section className={"hero" + (seed ? " typing" : "")}>
      {showCount && (
        <Modal
          title="Trait combinations"
          close={() => setShowCount(false)}
          variant="site-modal trait-counts"
        >
          <h2>Trait combinations</h2>
          <p>
            We multiply each style’s traits, built-in colors and details such as
            freckles. Some combinations look alike.
          </p>
          {styles.map(({ id, name, combinations }) => (
            <Link key={id} href={stylesPath(seed || "Nora", gender, id)}>
              <Graphic
                options={{
                  style: id,
                  seed: seed || "Nora",
                  traits,
                  motion: false,
                }}
              />
              {name}
              <span>{combinations.toLocaleString("en-US")}</span>
            </Link>
          ))}
          <div>
            Total estimate <span>{TOTAL.toLocaleString("en-US")}</span>
          </div>
          <p>
            Gender filters the available choices. Custom colors, rotation and
            image size are excluded.
          </p>
        </Modal>
      )}
      <Wall />
      <div className="hero-veil" />
      <div className="hero-center">
        <span className="hero-logo" />
        <h1>Inkfolk</h1>
        <p>
          <button
            type="button"
            className="combination-link"
            onClick={() => setShowCount(true)}
            aria-haspopup="dialog"
            aria-label="How we count trait combinations"
          >
            <Count />
          </button>{" "}
          estimated trait combinations.{" "}
          <span>{styles.length} free portrait styles.</span>
        </p>
        <form
          className="hero-search"
          onSubmit={(e) => {
            e.preventDefault();
            onGo(seed ? gender : "");
          }}
        >
          <Search size={19} />
          <input
            placeholder="Type your name…"
            value={name}
            maxLength={128}
            onChange={(e) => setName(e.target.value)}
            aria-label="Type your name"
          />
          <button>
            <span className="hero-long">See my avatar</span>
            <span className="hero-short">Go</span>
          </button>
        </form>
        <div className="hero-foot">
          <nav
            className="hero-links"
            aria-label="Explore Inkfolk"
            inert={!!seed}
          >
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="hero-dev" inert={!!seed}>
            <Install />
            <Link href="/docs#mcp">
              <McpMark size={15} />
              MCP server
            </Link>
          </div>
          <div className="hero-stars" inert={!!seed}>
            <Stars />
          </div>
          <div className="hero-reveal" aria-live="polite">
            {seed && <GenderSwitch value={gender} onChange={setGender} />}
            {seed &&
              styles.map(({ id: style, name: styleName }, i) => (
                <Link
                  key={style}
                  className="hero-card"
                  style={{ animationDelay: i * 32 + "ms" }}
                  href={playPath({ style, seed, traits })}
                  aria-label={`Open the ${styleName} avatar for ${seed} in Playground`}
                >
                  <span className="hero-card-face">
                    <Graphic
                      options={{
                        style,
                        seed,
                        shape: "square",
                        motion: false,
                        traits,
                      }}
                    />
                  </span>
                  <small>{styleName}</small>
                </Link>
              ))}
          </div>
        </div>
      </div>
      <a
        className="hero-promo"
        href="https://smoothrecorder.com/?ref=inkfolk&utm_source=inkfolk&utm_medium=referral&utm_campaign=hero"
        target="_blank"
        rel="noopener"
        inert={!!seed}
      >
        <span>Also by me</span>
        <b>Smooth Recorder</b>
        <ArrowUpRight size={14} />
      </a>
    </section>
  );
}
