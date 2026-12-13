"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { playPath, styles } from "@/lib/generate";
import { Graphic, Site } from "@/components/site";

const seeds = ["Nora", "Kai", "Aria", "Leo", "Maya", "Sam", "Cleo", "Amir"];
export default function Gallery() {
  return (
    <Site>
      <div className="wide inner-page styles-page">
        <h1>Avatar styles</h1>
        <p className="lede">
          Two hand-drawn styles that share the same traits. A name always gets
          the same face, so you can switch styles any time.
        </p>
        <div className="style-features">
          {styles.map((style) => (
            <article key={style.id} className="style-feature">
              <Link
                href={"/styles/" + style.id}
                className="style-feature-art"
                aria-label={"See " + style.name + " variations"}
              >
                {seeds.map((seed) => (
                  <Graphic
                    key={seed}
                    options={{
                      style: style.id,
                      seed,
                      shape: "rounded",
                      motion: false,
                    }}
                  />
                ))}
              </Link>
              <div className="style-feature-body">
                <h2>{style.name}</h2>
                <p>{style.description}</p>
                <ul>
                  {Object.entries(style.options).map(([key, values]) => (
                    <li key={key}>
                      <b>{values.length}</b> {key}
                    </li>
                  ))}
                  <li>{style.license} license</li>
                </ul>
                <div className="style-feature-actions">
                  <Link className="act primary" href={"/styles/" + style.id}>
                    Explore <ArrowRight size={16} />
                  </Link>
                  <Link
                    className="act secondary"
                    href={playPath({ style: style.id, seed: "Nora" })}
                  >
                    Playground <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Site>
  );
}
