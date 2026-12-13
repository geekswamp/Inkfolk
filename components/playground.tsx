"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  ChevronDown,
  FlipHorizontal2,
  Link2,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  avatarPath,
  createAvatar,
  getStyle,
  playPath,
  styles,
  type Settings,
  shapes,
} from "@/lib/generate";
import { paper } from "@/lib/illustrations";
import {
  CopyButton,
  examples,
  Graphic,
  Seed,
  Site,
  Snippets,
  useOrigin,
} from "./site";
import { Modal } from "./ui";

export default function Playground({
  initial,
  error,
}: {
  initial: Settings;
  error: string;
}) {
  const origin = useOrigin();
  const [warning, warn] = useState(error);
  const [draft, setDraft] = useState(initial);
  const [format, setFormat] = useState<"svg" | "png">("svg");
  const [picker, pick] = useState(false);
  const [query, search] = useState("");
  const options = { ...draft, seed: draft.seed.trim() || "Nora" };
  const {
    style,
    shape = "circle",
    scale = 100,
    rotate = 0,
    flip = false,
    size = 512,
    background,
    traits = {},
  } = options;
  const info = getStyle(style);
  const motion = options.motion ?? info.animated;
  const edit = (patch: Partial<Settings>) => {
    warn("");
    setDraft({ ...draft, ...patch });
  };
  function changeStyle(id: string) {
    const dest = getStyle(id);
    edit({
      style: id,
      traits: {},
      motion: dest.animated && (!info.animated || motion),
      background:
        !dest.backdrop || (!dest.transparent && background === "transparent")
          ? undefined
          : background,
    });
    pick(false);
  }
  function trait(name: string, v: string) {
    const next = { ...traits };
    if (v) next[name] = v;
    else delete next[name];
    edit({ traits: next });
  }
  const matches = styles.filter((s) =>
    (s.id + " " + s.name + " " + s.category)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <Site settings={options}>
      <div className="wide inner-page">
        <div className="section-title">
          <h1>Playground</h1>
          <div className="row-actions">
            <button
              className="act secondary"
              title="Reset settings"
              aria-label="Reset settings"
              onClick={() => {
                setDraft({ style, seed: options.seed });
                setFormat("svg");
                warn("");
              }}
            >
              <RotateCcw />
            </button>
            <CopyButton value={origin + playPath(options)} label="Copy link" />
            <a
              href={avatarPath(options, format) + "&download=1"}
              className="act primary"
              download
            >
              <ArrowDownToLine size={18} />
              Download {format.toUpperCase()}
            </a>
          </div>
        </div>
        {warning && (
          <p role="alert">
            Couldn’t load that design. {warning} Showing the default instead.
          </p>
        )}
        <div className="play-grid">
          <div className="play-stage">
            <div className="artboard">
              <div className="art-actions">
                <button
                  aria-pressed={flip}
                  onClick={() => edit({ flip: !flip })}
                  title="Flip horizontally"
                  aria-label="Flip horizontally"
                >
                  <FlipHorizontal2 />
                </button>
                <button
                  onClick={() =>
                    navigator.share
                      ? navigator
                          .share({ url: origin + playPath(options) })
                          .catch(() => {})
                      : window.open(
                          avatarPath(options, format),
                          "_blank",
                          "noopener,noreferrer",
                        )
                  }
                  title="Share or open"
                  aria-label="Share or open"
                >
                  <Link2 />
                </button>
              </div>
              <div className="portrait-art">
                <Graphic
                  alt={info.name + " avatar"}
                  options={{ ...options, motion: format === "svg" && motion }}
                />
              </div>
              <div className="variation-list">
                {examples.slice(0, 7).map((name) => (
                  <button
                    key={name}
                    aria-label={"Use seed " + name}
                    aria-pressed={options.seed === name}
                    title={name}
                    onClick={() => edit({ seed: name })}
                  >
                    <Graphic
                      options={{ ...options, seed: name, motion: false }}
                    />
                  </button>
                ))}
              </div>
            </div>
            <Snippets
              options={{
                ...options,
                ...(format === "png" ? { motion: false } : {}),
              }}
              format={format}
            />
            <div className="row-actions">
              <CopyButton label="Copy SVG" value={createAvatar(options)} />
              <a
                className="textlink"
                target="_blank"
                rel="noreferrer"
                href={avatarPath(options, "json")}
              >
                JSON <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <aside className="play-tuning">
            <div className="tuning-heading">
              <h2>Style</h2>
              <Link className="textlink" href={"/styles/" + style}>
                Details <ArrowUpRight size={15} />
              </Link>
            </div>
            <button
              className="select-style"
              onClick={() => {
                search("");
                pick(true);
              }}
            >
              <Graphic options={{ seed: options.seed, style, motion: false }} />
              {info.name}
              <ChevronDown />
            </button>
            <Seed value={draft.seed} set={(seed) => edit({ seed })} />
            {Object.keys(info.options).length > 0 && (
              <div className="tuning-section trait-list">
                {Object.entries(info.options).map(([key, list]) => (
                  <label key={key}>
                    {key}
                    <select
                      value={traits[key] ?? ""}
                      onChange={(e) => trait(key, e.target.value)}
                    >
                      <option value="">Auto</option>
                      {list.map((val) => (
                        <option key={val} value={val}>
                          {val}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}
            <div className="tuning-section">
              {info.backdrop && (
                <>
                  <div className="tuning-heading">
                    <h2>Background</h2>
                    <button
                      className="textlink"
                      onClick={() => edit({ background: undefined })}
                    >
                      {background ? "Reset" : "Auto"}
                    </button>
                  </div>
                  <div className="picker-dots">
                    {[
                      ...paper,
                      ...(info.transparent ? ["transparent"] : []),
                    ].map((bg) => (
                      <button
                        key={bg}
                        className={bg === "transparent" ? "transparent" : ""}
                        aria-label={bg}
                        aria-pressed={bg === background}
                        style={{ backgroundColor: bg }}
                        onClick={() => edit({ background: bg })}
                      >
                        {bg === background && <Check />}
                      </button>
                    ))}
                    <label className="pick-any" title="Custom color">
                      <input
                        type="color"
                        value={
                          !background || background === "transparent"
                            ? "#6455f5"
                            : background
                        }
                        aria-label="Custom background"
                        onChange={(e) => edit({ background: e.target.value })}
                      />
                    </label>
                  </div>
                </>
              )}
              <div className="pieces">
                {shapes.map((s) => (
                  <button
                    key={s}
                    aria-pressed={s === shape}
                    onClick={() => edit({ shape: s })}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <label className="line-range">
                Scale
                <input
                  type="range"
                  min="50"
                  max="150"
                  value={scale}
                  onChange={(e) => edit({ scale: Number(e.target.value) })}
                />
                <output>{scale}%</output>
              </label>
              <label className="line-range">
                Rotate
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={rotate}
                  onChange={(e) => edit({ rotate: Number(e.target.value) })}
                />
                <output>{rotate}°</output>
              </label>
              {info.animated && (
                <div className="tuning-heading">
                  <span>Animation {format === "png" ? "(SVG only)" : ""}</span>
                  <button
                    aria-label="Animation"
                    role="switch"
                    disabled={format === "png"}
                    aria-checked={format === "svg" && motion}
                    onClick={() => edit({ motion: !motion })}
                  >
                    <span />
                  </button>
                </div>
              )}
            </div>
            <div className="tuning-section trait-list">
              <label>
                Format
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as "svg" | "png")}
                >
                  <option value="svg">SVG</option>
                  <option value="png">PNG</option>
                </select>
              </label>
              <label>
                Size
                <select
                  value={size}
                  onChange={(e) => edit({ size: Number(e.target.value) })}
                >
                  {[...new Set([32, 64, 128, 256, 512, 1024, 2048, size])]
                    .sort((a, b) => a - b)
                    .map((n) => (
                      <option key={n} value={n}>
                        {n} px
                      </option>
                    ))}
                </select>
              </label>
            </div>
          </aside>
        </div>
      </div>
      {picker && (
        <Modal
          title="Choose a style"
          variant="site-modal style-picker"
          close={() => pick(false)}
        >
          <h2>Choose a style</h2>
          <label className="searchbox">
            <Search size={18} />
            <input
              placeholder="Search styles"
              aria-label="Search styles"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div className="pick-grid">
            {matches.map((s) => (
              <button
                key={s.id}
                aria-pressed={style === s.id}
                onClick={() => changeStyle(s.id)}
              >
                <Graphic
                  options={{ style: s.id, seed: options.seed, motion: false }}
                />
                {s.name}
              </button>
            ))}
          </div>
          {!matches.length && <p>No matches. Try another search.</p>}
        </Modal>
      )}
    </Site>
  );
}
