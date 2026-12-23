"use client";
import { useState } from "react";
import { site } from "@/config/site";
import InvestorModal from "./InvestorModal";
import Logo from "./Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4" aria-label="Main">
          <a href="#waitlist" className="flex items-center gap-2 font-serif text-2xl">
            <Logo />
            {site.name}
          </a>
          <div className="flex items-center gap-2 sm:gap-6">
            <a href="#waitlist" className="hidden text-sm font-medium text-ink/70 hover:text-ink sm:block">Pricing</a>
            <a href="#how-it-works" className="hidden text-sm font-medium text-ink/70 hover:text-ink sm:block">How It Works</a>
            <a href="#about" className="hidden text-sm font-medium text-ink/70 hover:text-ink sm:block">About</a>
            <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-ink px-4 py-2 text-sm font-semibold transition hover:bg-ink hover:text-cream">
              For Investors
            </button>
          </div>
        </nav>
      </header>
      <InvestorModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
