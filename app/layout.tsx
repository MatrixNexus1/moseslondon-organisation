import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "moseslondon.organisation",
  description:
    "MOSESLONDON ORGANISATION — Building Possibilities. Connecting Industries. Creating the Future.",
  openGraph: {
    title: "moseslondon.organisation",
    description:
      "An interconnected organisation bringing together innovation, technology, lifestyle, healthcare, finance, infrastructure and enterprise.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "moseslondon.organisation",
    description: "Building Possibilities. Connecting Industries. Creating the Future."
  },
  metadataBase: new URL("https://moseslondon.organisation")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
