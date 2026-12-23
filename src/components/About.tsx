import { site } from "@/config/site";

export default function About() {
  return (
    <section id="about" className="px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl sm:text-4xl">{site.about.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-ink/70">{site.about.intro}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.about.pillars.map((pillar) => (
            <article key={pillar.title} className="rounded-2xl border border-ink/10 bg-white/70 p-6">
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-ink/70">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
