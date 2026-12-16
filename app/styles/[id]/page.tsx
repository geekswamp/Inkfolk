import { notFound } from "next/navigation";
import { genders, styleIds } from "@/lib/generate";
import Details from "@/components/details";
export default async function Style({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ seed?: string; gender?: string }>;
}) {
  const { id } = await params;
  if (!styleIds.some((style) => style === id)) notFound();
  const { seed, gender } = await searchParams;
  return (
    <Details
      key={JSON.stringify([id, seed, gender])}
      id={id}
      initialGender={genders.find((option) => option === gender) ?? ""}
      initial={
        typeof seed === "string" && seed.trim() ? seed.slice(0, 128) : "Nora"
      }
    />
  );
}
