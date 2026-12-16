"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Site } from "./site";
import Hero from "./hero";
import { galleryPath } from "@/lib/gallery";

export default function Home() {
  const [name, setName] = useState("");
  const router = useRouter();
  return (
    <Site bare>
      <Hero
        name={name}
        setName={setName}
        onGo={(gender) => router.push(galleryPath(name.trim(), gender))}
      />
    </Site>
  );
}
