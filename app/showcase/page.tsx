import Showcase from "@/components/showcase";
import { parseSettings, type Settings } from "@/lib/generate";

export const metadata = { title: "Showcase · Inkfolk" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams))
    if (typeof value === "string") query.set(key, value);
  if (!query.has("seed")) query.set("seed", "Nora Diaz");
  let initial: Settings;
  let error = "";
  try {
    initial = parseSettings(query.get("style") ?? "studio", query);
  } catch (cause) {
    initial = { style: "studio", seed: "Nora Diaz" };
    error = cause instanceof Error ? cause.message : "Invalid settings";
  }
  return <Showcase key={query.toString()} initial={initial} error={error} />;
}
