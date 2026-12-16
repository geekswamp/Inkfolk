"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Search } from "lucide-react";
import {
  avatarPath,
  compatibleTraits,
  playPath,
  type Gender,
  type Settings,
  type Shape,
} from "@/lib/generate";
import { GenderSwitch, ShapeSwitch, StyleSwitch } from "./avatar-controls";
import { CopyButton, Graphic, Seed, Site, Snippets, useOrigin } from "./site";
import ProfileCover from "./profile-cover";
import css from "./showcase.module.css";

const people = [
  {
    name: "Nora Diaz",
    role: "Design lead",
    online: true,
    week: [18, 24, 21, 32, 26, 12, 9],
  },
  {
    name: "Kai Lee",
    role: "Engineer",
    online: true,
    week: [20, 15, 28, 16, 23, 14, 12],
  },
  {
    name: "Amir Haddad",
    role: "Engineer",
    online: false,
    week: [9, 22, 14, 11, 19, 14, 8],
  },
  {
    name: "Cleo Park",
    role: "Product",
    online: true,
    week: [13, 10, 11, 15, 21, 8, 3],
  },
  {
    name: "Sasha Ivanova",
    role: "Research",
    online: false,
    week: [7, 12, 9, 15, 11, 6, 4],
  },
  {
    name: "Ravi Rao",
    role: "Support",
    online: true,
    week: [8, 5, 6, 10, 6, 3, 5],
  },
];
type Person = (typeof people)[number];
const online = people.filter((person) => person.online);
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const conversation = [
  {
    who: people[0],
    text: "New onboarding screens are ready for review.",
    time: "9:41",
  },
  {
    who: people[1],
    text: "I like the new portraits. Can we use them in chat too?",
    time: "9:43",
  },
  {
    who: people[3],
    text: "Yes! I’ll add them to the team page.",
    time: "9:46",
  },
];

function Activity({ week }: { week: number[] }) {
  const peak = Math.max(...week);
  return (
    <figure className={css.activity}>
      <figcaption>
        {week.reduce((total, n) => total + n, 0)} commits
        <small>This week</small>
      </figcaption>
      <div className={css.bars}>
        {week.map((count, i) => (
          <div
            className={css.day}
            key={days[i]}
            title={`${days[i]} · ${count} commits`}
          >
            <small>{count}</small>
            <span
              style={{ height: (63 * count) / peak }}
              data-peak={peak === count}
            />
            <small>{days[i]}</small>
          </div>
        ))}
      </div>
    </figure>
  );
}

type TeamProps = {
  person: Person;
  choose: (person: Person) => void;
  avatarFor: (person: Person) => Settings;
  shape: Shape;
};

function Team({ person, choose, avatarFor, shape }: TeamProps) {
  const [query, setQuery] = useState("");
  const filter = query.trim().replace(/^@/, "").toLowerCase();
  const matches = people.filter((p) =>
    (avatarFor(p).seed + " " + p.role).toLowerCase().includes(filter),
  );
  function select(p: Person) {
    choose(p);
    setQuery("");
  }
  return (
    <section className={css.team} aria-label="Team members">
      <div className={css.heading}>
        <h2>Team</h2>
        <span>{online.length} online</span>
      </div>
      <label className={css.search}>
        <Search size={16} />
        <input
          type="search"
          placeholder="Find a teammate"
          aria-label="Find a teammate"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              matches.length > 0 &&
              !e.nativeEvent.isComposing
            )
              select(matches[0]);
          }}
        />
      </label>
      {matches.length > 0 ? (
        <ul>
          {matches.map((p) => (
            <li key={p.name}>
              <button
                type="button"
                className={css.person}
                aria-pressed={person === p}
                aria-label={
                  avatarFor(p).seed +
                  ", " +
                  p.role +
                  (p.online ? ", online" : ", away")
                }
                data-shape={shape}
                title={avatarFor(p).seed}
                onClick={() => select(p)}
              >
                <span className={css.presence} data-online={p.online}>
                  <Graphic options={{ ...avatarFor(p), motion: false }} />
                </span>
                <span className={css.identity}>
                  <span>{avatarFor(p).seed}</span>
                  <small>{p.role}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={css.none} role="status">
          No teammates found.
        </p>
      )}
    </section>
  );
}

const tasks = [
  { title: "Sketch the profile page", who: people[0] },
  { title: "Review onboarding copy", who: people[3] },
  { title: "Try the mobile layout", who: people[1] },
  { title: "Run usability sessions", who: people[4] },
  { title: "Check image downloads", who: people[2] },
  { title: "Update the help guide", who: people[5] },
];

function Tasks({ person, choose, avatarFor }: TeamProps) {
  const [done, setDone] = useState([0, 1]);
  return (
    <div className={css.tasks}>
      <div className={css.summary}>
        <span>Release checklist</span>
        <span aria-live="polite">
          {done.length} of {tasks.length}
        </span>
      </div>
      <progress
        aria-label="Release progress"
        value={done.length}
        max={tasks.length}
      />
      {tasks.map(({ title, who }, i) => {
        const checked = done.includes(i);
        const avatar = avatarFor(who);
        return (
          <div key={title} className={css.task}>
            <label>
              <input
                type="checkbox"
                checked={checked}
                onChange={() =>
                  setDone(checked ? done.filter((n) => n !== i) : [...done, i])
                }
              />
              <span>{checked && <Check size={13} />}</span>
              {title}
            </label>
            <button
              onClick={() => choose(who)}
              aria-pressed={who === person}
              aria-label={"View " + avatar.seed}
              title={avatar.seed}
            >
              <Graphic options={{ ...avatar, motion: false }} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function Chat(team: TeamProps) {
  const { person, choose, avatarFor, shape } = team;
  const [panel, setPanel] = useState("Chat");
  const [messages, setMessages] = useState(conversation);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLUListElement>(null);
  const firstName = avatarFor(person).seed.split(" ")[0];
  return (
    <section className={css.chat} aria-label="Team workspace">
      <div className={css.heading}>
        <div className={css.tabs} role="group" aria-label="Team views">
          {["Chat", "Tasks"].map((item) => (
            <button
              key={item}
              aria-pressed={item === panel}
              onClick={() => setPanel(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div
          className={css.stack}
          data-shape={shape}
          title={online.map((p) => avatarFor(p).seed).join(", ") + " online"}
        >
          {online.map((p) => (
            <Graphic
              key={p.name}
              options={{ ...avatarFor(p), motion: false }}
            />
          ))}
        </div>
      </div>
      <div className={css.chatView} hidden={panel !== "Chat"}>
        <ul className={css.messages} role="log" ref={log} aria-label="Messages">
          {messages.map(({ who, text, time }, i) => (
            <li key={i} className={who === person ? css.mine : undefined}>
              <button
                type="button"
                onClick={() => choose(who)}
                aria-label={"View " + avatarFor(who).seed}
              >
                <Graphic options={{ ...avatarFor(who), motion: false }} />
              </button>
              <div>
                <div className={css.meta}>
                  <span>{avatarFor(who).seed}</span>
                  <small>{time}</small>
                </div>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <form
          className={css.composer}
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            const time = new Date().toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            });
            setMessages([
              ...messages,
              { who: person, text: draft.trim(), time },
            ]);
            setDraft("");
            requestAnimationFrame(() => {
              if (log.current) log.current.scrollTop = log.current.scrollHeight;
            });
          }}
        >
          <Graphic options={{ ...avatarFor(person), motion: false }} />
          <input
            aria-label={"Reply as " + avatarFor(person).seed}
            placeholder={"Reply as " + firstName}
            value={draft}
            maxLength={500}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" aria-label="Send" disabled={!draft.trim()}>
            <ArrowUp size={17} />
          </button>
        </form>
      </div>
      <div hidden={panel !== "Tasks"}>
        <Tasks {...team} />
      </div>
    </section>
  );
}

const sizes = [24, 32, 48, 64, 96];

export default function Showcase({
  initial,
  error,
}: {
  initial: Settings;
  error: string;
}) {
  const [person, choose] = useState(people[0]);
  const [style, setStyle] = useState(initial.style);
  const [shape, setShape] = useState<Shape>(initial.shape ?? "circle");
  const [size, setSize] = useState(64);
  const [designs, setDesigns] = useState<Settings[]>(() =>
    people.map((p, i) =>
      i === 0 ? initial : { seed: p.name, style: initial.style },
    ),
  );
  const origin = useOrigin();
  const index = people.indexOf(person);
  const draft = designs[index];
  function edit(patch: Partial<Settings>) {
    setDesigns((prev) =>
      prev.map((d, i) => (i === index ? { ...d, ...patch } : d)),
    );
  }
  function changeGender(value: Gender | "") {
    const traits = { ...draft.traits };
    if (value) traits.gender = value;
    else delete traits.gender;
    edit({ traits });
  }
  function avatarFor(member: Person): Settings {
    const design = designs[people.indexOf(member)];
    return {
      ...design,
      style,
      shape,
      seed: design.seed.trim() || member.name,
      traits: compatibleTraits(style, design.traits),
    };
  }
  const options = avatarFor(person);
  const team = { person, choose, avatarFor, shape };
  const url = origin + avatarPath({ ...options, size: 128 });
  const code = `<img src="${url.replaceAll("&", "&amp;")}" alt="Profile avatar" width="128" height="128" />`;

  return (
    <Site settings={options}>
      <div className={"wide page-body " + css.showcase}>
        <div className="page-top">
          <div className={css.title}>
            <h1>Showcase</h1>
            <p>Pick a teammate or try your own name.</p>
          </div>
          <div className={css.controls}>
            <Seed
              label="Name"
              value={draft.seed}
              set={(seed) => edit({ seed })}
            />
            <GenderSwitch
              compact
              value={draft.traits?.gender}
              onChange={changeGender}
            />
            <ShapeSwitch value={shape} onChange={setShape} />
          </div>
        </div>
        {error && <p role="alert">Couldn’t load the shared avatar. {error}</p>}
        <StyleSwitch options={options} onChange={setStyle} />
        <div className={css.example}>
          <Team {...team} />
          <section className={css.profile} aria-label="Profile">
            <div className={css.portrait} data-shape={shape}>
              <ProfileCover index={index} />
              <Graphic
                key={person.name + style}
                options={options}
                alt={options.seed + " avatar"}
              />
            </div>
            <h2 aria-live="polite" title={options.seed}>
              {options.seed}
            </h2>
            <p>{person.role}</p>
            <div className={css.actions}>
              <CopyButton value={code} label="Copy HTML" />
              <Link className="act primary" href={playPath(options)}>
                Customize <ArrowUpRight size={15} />
              </Link>
            </div>
            <Activity week={person.week} />
          </section>
          <Chat {...team} />
        </div>
        <div className={css.sizing}>
          <div>
            <h2>Actual sizes</h2>
            <p>Choose a size to update the code.</p>
            <div className={css.sizes} role="group" aria-label="Preview size">
              {sizes.map((n) => (
                <button
                  key={n}
                  aria-pressed={size === n}
                  aria-label={n + " pixels"}
                  onClick={() => setSize(n)}
                >
                  <span style={{ width: n }}>
                    <Graphic options={{ ...options, size: n, motion: false }} />
                  </span>
                  <small>{n}px</small>
                </button>
              ))}
            </div>
          </div>
          <Snippets options={{ ...options, size }} />
        </div>
      </div>
    </Site>
  );
}
