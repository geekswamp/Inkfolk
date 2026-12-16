import Welcome from "@/components/welcome";
import { genders, styleIds } from "@/lib/generate";

export const metadata = { title: "Gallery · Inkfolk" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { name, style, gender } = await searchParams;
  const initialName = typeof name === "string" ? name.slice(0, 128) : "";
  const initialStyle = styleIds.find((id) => id === style) ?? "all";
  const initialGender = genders.find((option) => option === gender) ?? "";
  return (
    <Welcome
      key={[initialGender, initialStyle, initialName].join(":")}
      initialName={initialName}
      initialStyle={initialStyle}
      initialGender={initialGender}
    />
  );
}
