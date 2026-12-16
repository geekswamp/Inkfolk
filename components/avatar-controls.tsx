import { ChevronDown } from "lucide-react";
import {
  compatibleTraits,
  genders,
  shapes,
  styles,
  type Gender,
  type Settings,
  type Shape,
} from "@/lib/generate";
import { Graphic } from "./site";

const choices = ["", ...genders] as const;
const genderLabel = { "": "Any", feminine: "Feminine", masculine: "Masculine" };

export function GenderSwitch({
  value = "",
  onChange,
  compact = false,
}: {
  value?: string;
  onChange: (value: Gender | "") => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <label className="gender-picker">
        <select
          aria-label="Gender"
          value={value}
          onChange={(event) =>
            onChange(
              genders.find((option) => option === event.target.value) ?? "",
            )
          }
        >
          {choices.map((option) => (
            <option key={option} value={option}>
              {option ? genderLabel[option] : "Any gender"}
            </option>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden />
      </label>
    );
  }
  return (
    <div className="gender-field">
      <span>Gender</span>
      <div role="group" aria-label="Gender" className="choice-group">
        {choices.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {genderLabel[option]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StyleSwitch({
  options,
  onChange,
}: {
  options: Settings;
  onChange: (value: string) => void;
}) {
  return (
    <div
      className="choice-group style-switch"
      role="group"
      aria-label="Avatar style"
    >
      {styles.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          aria-pressed={options.style === id}
          onClick={() => onChange(id)}
        >
          <Graphic
            options={{
              ...options,
              traits: compatibleTraits(id, options.traits),
              style: id,
              motion: false,
            }}
          />
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}

export function ShapeSwitch({
  value,
  onChange,
}: {
  value: Shape;
  onChange: (value: Shape) => void;
}) {
  return (
    <div
      className="choice-group shape-switch"
      role="group"
      aria-label="Avatar shape"
    >
      {shapes.map((shape) => {
        const label = shape[0].toUpperCase() + shape.slice(1);
        return (
          <button
            key={shape}
            type="button"
            aria-pressed={shape === value}
            aria-label={label}
            title={label}
            onClick={() => onChange(shape)}
          >
            <span className={shape} />
          </button>
        );
      })}
    </div>
  );
}
