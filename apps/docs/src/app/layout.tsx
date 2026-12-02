import type { Metadata } from "next";
import "@softsurface/ui/styles.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "Soft Surface UI",
  description:
    "A reusable React design system with quiet surfaces and purposeful details.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
