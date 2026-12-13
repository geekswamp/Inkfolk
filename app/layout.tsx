import type { Metadata } from "next";
import "@fontsource/cascadia-code/400.css";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "Inkfolk — Open Source Avatar Generator & API",
  description:
    "Generate consistent avatars from a name or ID. Explore styles, use the HTTP API, install the JavaScript library or connect your MCP client.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
