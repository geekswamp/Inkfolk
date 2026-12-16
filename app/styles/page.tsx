import { genders } from "@/lib/generate";
import Comparison from "./comparison";

export const metadata = { title: "Avatar styles · Inkfolk" };
export default async function Styles({
  searchParams,
}: {
  searchParams: Promise<{ seed?: string; gender?: string }>;
}) {
  const { seed, gender } = await searchParams;
  const name =
    typeof seed === "string" && seed.trim() ? seed.slice(0, 128) : "Nora";
  const choice = genders.find((option) => option === gender) ?? "";
  return (
    <Comparison
      key={choice + ":" + name}
      initial={name}
      initialGender={choice}
    />
  );
}
