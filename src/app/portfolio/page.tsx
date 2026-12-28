import Link from "next/link";
import { Arrow, CtaOrb, PageHero } from "@/components/Ui";
import { Shot } from "@/components/Visuals";
import { meta } from "@/lib/meta";
import { projects, site } from "@/lib/site";

export const metadata = meta("Portfolio — AutoJukti", "Projects built and run by AutoJukti, with live links and screenshots. New client case studies are added only when they are real and finished.", "/portfolio");

export default function Portfolio() {
  return (
    <>
      <PageHero
        crumbs={[["Portfolio", "/portfolio"]]}
        eyebrow="Portfolio"
        a="What we have"
        b="built."
        sub="Real, published projects — each with what it does, the tech behind it and where to try it. Client case studies will be added here as projects complete; we do not show made-up work."
      />

      <section className="py-20">
        <div className="wrap space-y-20">
          {projects.map((p, pi) => (
            <article key={p.title} className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
              <div className="rv">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="pill">{p.status}</span>
                  <span className="text-sm text-white/50">{p.year}</span>
                  {p.url && <a href={p.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan">Live <Arrow /></a>}
                </div>
                <h2 className="h2 mt-4">{p.title}</h2>
                <p className="mt-4 text-lg text-white/70">{p.summary}</p>
                <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-white/40">Highlights</h3>
                <ul className="mt-3 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-white/75"><span className="text-cyan" aria-hidden="true">✓</span>{h}</li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-white/40">Built with</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold">{t}</li>
                  ))}
                </ul>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener" className="btn btn-cta mt-8">Visit live project <Arrow /></a>
                )}
              </div>
              <div className="grid gap-5 sm:grid-cols-2 content-start">
                {p.images.map((img, i) => (
                  <figure key={img.src} className="rv">
                    <Shot src={img.src} alt={img.alt} eager={pi === 0 && i === 0} />
                    <figcaption className="mt-3 text-sm text-white/55">{img.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2 text-center">From the <em>team</em></h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#475569]">Beyond client work, the team also builds and shares its own projects.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            <li className="post rv p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet">Personal project</p>
              <h3 className="mt-1 text-lg font-semibold">Mridul — student &amp; developer</h3>
              <p className="mt-2 text-sm text-[#475569]">Personal portfolio of Md. Minhazul Islam Minas (Mridul): developer work and AI experiments outside of AutoJukti.</p>
              <a href="https://protfolio-2-ilh4.netlify.app/" target="_blank" rel="noopener" className="mt-4 inline-flex min-h-11 items-center font-semibold text-violet">Open portfolio <Arrow /></a>
            </li>
            <li className="post rv p-6" style={{ transitionDelay: "120ms" }}>
              <p className="text-xs font-semibold uppercase tracking-wide text-violet">In-house platform</p>
              <h3 className="mt-1 text-lg font-semibold">Student Tools</h3>
              <p className="mt-2 text-sm text-[#475569]">Our own free student platform — case study above, live and open to everyone in Bangladesh.</p>
              <a href={site.studentTools} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-11 items-center font-semibold text-violet">Visit Student Tools <Arrow /></a>
            </li>
          </ul>
        </div>
      </section>

      <section className="light pb-20">
        <div className="wrap text-center">
          <h2 className="h2">More <em>coming</em></h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#475569]">Client case studies are added here only when they are real, finished and approved for publication. We do not show made-up clients, testimonials or results.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/pricing" className="btn btn-cta">Start your project <Arrow /></Link>
            <Link href="/work" className="btn btn-light">Full case study: Student Tools</Link>
          </div>
          <p className="mt-6 text-sm text-[#64748B]">Questions about a project? Email <a className="text-violet underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
