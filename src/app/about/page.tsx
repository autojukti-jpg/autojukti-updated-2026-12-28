import { CtaOrb, PageHero } from "@/components/Ui";
import { Star } from "@/components/Visuals";
import { meta } from "@/lib/meta";
import { goals, site, team, teamPhotos, teamWork } from "@/lib/site";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata = meta("About Us and Team — AutoJukti", "Meet the five co-founders of AutoJukti, an AI automation agency serving businesses in Bangladesh and worldwide.", "/about");

export default function About() {
  return (
    <>
      <PageHero crumbs={[["About", "/about"]]} eyebrow="About AutoJukti" a="Smart automation for" b="smart business." sub={site.about} />
      <section className="light py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="rv">
            <h2 className="h2">Our <em>story</em></h2>
            <p className="mt-4 text-lg">Many businesses in Bangladesh talk to customers through comments and inboxes. Messages arrive at every hour, but people cannot sit beside a phone all day and night.</p>
            <p className="mt-4 text-lg">AutoJukti builds systems that handle this repeated work, so owners can spend their time on the business itself.</p>
          </div>
          <div className="rv">
            <h2 className="h2">Our <em>mission</em></h2>
            <p className="mt-4 text-2xl font-semibold text-violet">Smart Automation for Smart Business.</p>
            <p className="mt-4 text-lg">Make useful automation simple enough for any business owner to understand and use.</p>
            <h2 className="h2 mt-10">Our <em>vision</em></h2>
            <p className="mt-4 text-lg">A world where small businesses compete with big companies — because their messages, leads and follow-ups run automatically, day and night, in Bangladesh and worldwide.</p>
          </div>
        </div>
      </section>
      <section data-p className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute -right-40 -top-20 opacity-25"><Star /></div>
        <div className="wrap relative">
          <h2 className="h2">What we <em>value</em></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["Honesty", "No invented numbers or promises we cannot keep."], ["Simplicity", "Systems your team can actually use."], ["People first", "A human takes over when it matters."], ["Bangla-friendly", "We talk in the language you are comfortable with."]].map(([t, d]) => (
              <li key={t} className="card rv"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-white/65">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2 text-center">Company <em>goals</em></h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#475569]">What we are working toward, and who owns it. We keep these public so you can hold us to them.</p>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((g, i) => (
              <li key={g.title} className="post rv p-6" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="font-serif text-3xl italic text-violet">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{g.title}</h3>
                <p className="mt-2 text-sm text-[#475569]">{g.desc}</p>
                <p className="mt-3 text-sm font-semibold text-violet">{g.owner}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="light py-0 pb-20">
        <div className="wrap">
          <h2 className="h2 text-center">Meet the <em>team</em></h2>
          <ul className="mt-10 flex flex-wrap justify-center gap-5">
            {team.map(([name, role, ini, duty], i) => {
              const w = teamWork.find((t) => t.ini === ini);
              return (
                <li key={name} className="post rv w-full p-7 text-center sm:w-80" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                  {teamPhotos.includes(ini)
                    ? <img src={`${BP}/team/${ini}.jpg`} alt={name} loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover" />
                    : <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-violet to-blue font-serif text-4xl italic text-white" role="img" aria-label={`Initials of ${name}`}>{ini}</div>}
                  <h3 className="mt-4 text-lg font-semibold">
                    {w?.link
                      ? <a href={w.link} target="_blank" rel="noopener" className="underline decoration-violet/40 underline-offset-4 hover:decoration-violet" title="Personal portfolio">{name}</a>
                      : name}
                  </h3>
                  <p className="text-sm font-semibold text-violet">{role}</p>
                  {w?.link && <p className="mt-1 text-xs text-[#64748B]">Personal portfolio →</p>}
                  <p className="mt-2 text-sm">{duty}</p>
                  {w && (
                    <div className="mt-4 border-t border-[#14243A1c] pt-4 text-left">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">Focus areas</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {w.areas.map((a) => (
                          <li key={a} className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#334155]">{a}</li>
                        ))}
                      </ul>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#64748B]">Currently working on</p>
                      <p className="mt-1 text-sm text-[#334155]">{w.now}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
