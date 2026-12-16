import Home from "@/components/home";
import { redirect } from "next/navigation";
import { galleryPath } from "@/lib/gallery";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  if (query.style) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query))
      if (typeof value === "string") params.set(key, value);
    redirect("/playground?" + params);
  }
  if (typeof query.seed === "string")
    redirect(
      galleryPath(
        query.seed,
        typeof query.gender === "string" ? query.gender : "",
      ),
    );
  return <Home />;
}
