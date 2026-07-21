import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Groundwork — a design system with an AI layer",
  description:
    "Design tokens, semantic components and accessibility rules as data — legible to both people and AI, with an assistant that composes and lints against the system.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Nav />
        <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-8">{children}</main>
        <footer className="border-t border-[var(--border)] mt-8">
          <div className="max-w-6xl mx-auto px-5 py-5 text-xs text-[var(--fg-muted)] flex flex-wrap gap-x-3 gap-y-1 justify-between">
            <span>Groundwork — a reference design system. Example data is illustrative.</span>
            <span>Built by Akhil Madan · keedastudios.com</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
