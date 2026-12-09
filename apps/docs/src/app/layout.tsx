import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { OverlayScrollbars } from "../../../../packages/ui/src/components/overlay-scrollbars/OverlayScrollbars";
import "../../../../packages/ui/src/styles/globals.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_DOCS_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_DOCS_URL) }
    : {}),
  title: "SoftSurfaceUI | Components, documentation and playgrounds",
  description:
    "Explore source-owned React components, design foundations, rich Markdown, native diagrams, and official agent skills. Documentation for humans and coding agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <body>
        {children}
        <OverlayScrollbars />
      </body>
    </html>
  );
}
