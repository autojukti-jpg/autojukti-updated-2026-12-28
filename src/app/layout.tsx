import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/600.css";
import "./globals.css";
import { Footer, Navbar, Rail } from "@/components/Chrome";
import { ScrollEffects } from "@/components/Motion";
import ChatBot from "@/components/ChatBot";
import { JsonLd } from "@/components/Ui";
import { services, site, socials } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: "AutoJukti", description: site.about, keywords: ["AI automation agency Bangladesh", "lead gen automation", "Facebook automation", "Messenger automation", "website automation system", "email automation", "AutoJukti"], authors: [{ name: "AutoJukti", url: site.url }], creator: "AutoJukti", publisher: "AutoJukti", other: { "google-adsense-account": "ca-pub-1321115196335980" } };
export const viewport: Viewport = { themeColor: "#0B1220" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3 focus:text-ink">Skip to content</a>
        <Navbar />
        <Rail />
        <main id="main">{children}</main>
        <Footer />
        <ScrollEffects />
        <ChatBot />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url, logo: `${site.url}/brand/icon-square.png`, image: `${site.url}/og.png`, description: site.about, email: site.email, slogan: site.tagline, areaServed: ["Bangladesh", "Worldwide"], knowsAbout: services.map((s) => s.name), contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: "support@autojukti.com", url: site.messengerUrl, availableLanguage: ["en", "bn"] }], sameAs: socials.filter((s) => s.url).map((s) => s.url) },
          { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, description: site.about, inLanguage: "en", publisher: { "@id": `${site.url}/#org` } },
        ] }} />
              <script dangerouslySetInnerHTML={{ __html: "(function(){try{var d=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"mobile":"desktop";var e="";var b=JSON.stringify({site:"agency",page:location.pathname,referrer:document.referrer||"",device:d,email:e});if(navigator.sendBeacon){navigator.sendBeacon("https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-traffic",new Blob([b],{type:"application/json"}));}else{fetch("https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-traffic",{method:"POST",headers:{"Content-Type":"application/json"},body:b,keepalive:true}).catch(function(){});}}catch(_){}})();" }} />
      </body>
    </html>
  );
}
