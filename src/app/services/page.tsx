import { CtaOrb, PageHero, ServiceCards } from "@/components/Ui";
import { meta } from "@/lib/meta";
import { services } from "@/lib/site";
import Link from "next/link";

export const metadata = meta("Automation Services — AutoJukti", "Lead Gen, Facebook, Messenger, Website and Email automation from AutoJukti. Compare what each system does.", "/services");

const rows: [string, string, string][] = [
  ["Lead Gen Automation", "Ads, comments, forms", "Leads get lost or forgotten"],
  ["Facebook Automation", "Page comments and messages", "Comments wait too long"],
  ["Messenger Automation", "Messenger inbox", "You reply to the same questions all day"],
  ["Website Automation System", "Your website", "Visitors leave without contacting you"],
  ["Email Automation", "Email", "Follow-ups never get sent"],
];

export default function Services() {
  return (
    <>
      <PageHero crumbs={[["Services", "/services"]]} eyebrow="Services" a="Pick the system" b="you need." sub="Start with the problem that costs you the most time. Systems can be combined later." />
      <section className="py-20"><div className="wrap"><ServiceCards list={services} as="h2" /></div></section>
      <section className="light py-20">
        <div className="wrap">
          <h2 className="h2">What you can <em>expect</em></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["Honest scoping", "You get a written scope and a real quote before anyone builds anything."], ["Tested with you", "Every flow is tested on your actual posts, inbox or forms before launch."], ["You keep the keys", "Pages, accounts and content stay under your ownership."], ["Plain-language support", "Bangla or English — whichever you are comfortable with."]].map(([t, d]) => (
              <div key={t} className="post rv p-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1.5 text-sm text-[#475569]">{d}</p></div>
            ))}
          </div>
          <p className="rv mt-8 text-sm text-[#64748B]">We build on official, widely used tools — Meta's platform for Facebook and Messenger, plus the automation and hosting services we agree on with you. We will never point you at unofficial or risky shortcuts.</p>
        </div>
      </section>
      <section className="light pb-20">
        <div className="wrap">
          <h2 className="h2">Compare <em>at a glance</em></h2>
          <div className="mt-8 grid gap-3">
            {rows.map(([n, where, when], i) => (
              <Link key={n} href={`/services/${services[i].slug}`} className="rv grid gap-1 rounded-2xl border border-deep/15 p-5 hover:bg-deep/5 md:grid-cols-[1.3fr_1fr_1.4fr] md:gap-6">
                <h3 className="font-semibold">{n}</h3>
                <p><span className="text-sm text-violet">Works on: </span>{where}</p>
                <p><span className="text-sm text-violet">Choose it if: </span>{when}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaOrb />
    </>
  );
}
