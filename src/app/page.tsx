import { Suspense } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import { site } from "@/config/site";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <Hero />
        </Suspense>
        <HowItWorks />
        <About />
      </main>
      <footer className="border-t border-ink/10 py-10 text-center text-sm text-ink/60">
        <p>© {new Date().getFullYear()} {site.name} · {site.domain}</p>
      </footer>
    </>
  );
}
