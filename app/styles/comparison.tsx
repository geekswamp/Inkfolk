"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { playPath, styles, type Gender } from "@/lib/generate";
import { Graphic, Seed, Site, examples } from "@/components/site";
import { GenderSwitch } from "@/components/avatar-controls";
import { stylesPath } from "@/lib/gallery";
import css from "./styles.module.css";

export default function Comparison({
  initial,
  initialGender,
}: {
  initial: string;
  initialGender: Gender | "";
}) {
  const [name, setName] = useState(initial);
  const [gender, setGender] = useState(initialGender);
  const seed = name.trim() || "Nora";
  const index = examples.indexOf(seed);
  const left =
    index < 0
      ? examples[0]
      : examples[(index + examples.length - 1) % examples.length];
  const right =
    index < 0 ? examples[1] : examples[(index + 1) % examples.length];
  const traits = gender ? { gender } : undefined;

  return (
    <Site settings={{ seed, style: "folk", traits }}>
      <div className="wide page-body">
        <div className="page-top">
          <div>
            <h1>Avatar styles</h1>
            <p>Compare the same name across all {styles.length} styles.</p>
          </div>
          <div className={css.seed}>
            <Seed value={name} set={setName} />
            <GenderSwitch compact value={gender} onChange={setGender} />
          </div>
        </div>
        <div className={css.grid}>
          {styles.map((style) => {
            const options = {
              style: style.id,
              seed,
              traits,
              shape: "rounded",
            } as const;
            const details = stylesPath(seed, gender, style.id);
            const side = (other: string) => (
              <button
                type="button"
                onClick={() => setName(other)}
                aria-label={"Compare " + other + " in all styles"}
                title={other}
              >
                <Graphic options={{ ...options, seed: other, motion: false }} />
              </button>
            );
            return (
              <article key={style.id}>
                <div className={css.scene} data-style={style.id}>
                  {side(left)}
                  <Link
                    href={details}
                    aria-label={
                      "Explore " + style.name + " variations for " + seed
                    }
                  >
                    <Graphic
                      options={options}
                      alt={seed + " in " + style.name}
                    />
                  </Link>
                  {side(right)}
                </div>
                <div className={css.info}>
                  <h2>
                    <Link href={details}>
                      {style.name} <ArrowRight size={18} />
                    </Link>
                  </h2>
                  <Link
                    className={"act secondary " + css.edit}
                    href={playPath(options)}
                    aria-label={"Open " + style.name + " in Playground"}
                  >
                    Playground <ArrowUpRight size={15} />
                  </Link>
                </div>
                <p className={css.description}>{style.description}</p>
              </article>
            );
          })}
        </div>
        <div className={css.license}>
          <span>Original Inkfolk artwork · SVG and PNG</span>
          <a href="/license.txt">
            MIT license <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </Site>
  );
}
