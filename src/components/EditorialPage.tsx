import type { ReactNode } from "react";
import { Link } from "react-router";
import Footer from "./Footer";

const HEADING = "'Sora', -apple-system, BlinkMacSystemFont, sans-serif";
const MONO = "'Roboto Mono', monospace";

interface EditorialPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

export default function EditorialPage({ eyebrow, title, intro, children }: EditorialPageProps) {
  return (
    <div className="min-h-screen bg-[#1e2530] text-[#e8e6e1]">
      <header className="border-b border-[#3a4450]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="text-sm font-semibold tracking-[0.15em] uppercase text-[#d4b84a] hover:opacity-75 transition-opacity"
            style={{ fontFamily: HEADING }}
          >
            Kahvi 2050
          </Link>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#e8e6e1]/35" style={{ fontFamily: MONO }}>
            Helsinki / 2050
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-5xl">
          <p
            className="text-xs font-medium tracking-[0.28em] uppercase text-[#d4b84a]"
            style={{ fontFamily: MONO }}
          >
            {eyebrow}
          </p>
          <h1
            className="mt-5 text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-[-0.04em]"
            style={{ fontFamily: HEADING }}
          >
            {title}
          </h1>
          <p
            className="mt-8 max-w-4xl text-base sm:text-lg leading-8 text-[#e8e6e1]/70"
            style={{ fontFamily: MONO }}
          >
            {intro}
          </p>
        </div>

        <div
          className="mt-14 sm:mt-20 pt-10 border-t border-[#3a4450] grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
          style={{ fontFamily: MONO }}
        >
          {children}
        </div>
      </main>

      <Footer accent="#d4b84a" />
    </div>
  );
}
