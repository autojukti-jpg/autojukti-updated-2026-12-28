"use client";

import { useEffect, useMemo, useState } from "react";
import { goals, projects, site, team, teamPhotos, teamWork, type Goal } from "@/lib/site";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Internal team access only. Static export has no server, so this gate is a
// convenience lock (obscures the panel from casual visitors), not real security.
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "";

type Tab = "goals" | "team" | "projects" | "leads";
type DraftProject = { title: string; status: "In progress" | "Live" | "Not shown"; url: string; note: string; added: string };
type Lead = { id: string; name: string; business: string; service: string; status: "New" | "Consulted" | "Quoted" | "Won" | "Lost"; note?: string; date: string };
type GoalProgress = Record<string, { pct: number; note: string; updated: string }>;

const SEED_LEADS: Lead[] = [
  { id: "L-001", name: "Student Tools", business: "Own project", service: "Website Automation System", status: "Won", note: "Live — CGPA, CV maker, jobs and scholarships.", date: "2026-08-12" },
];

function useStored<T>(key: string, seed: T): [T, (v: T) => void] {
  const [val, setVal] = useState<T>(seed);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setVal(JSON.parse(raw));
    } catch { /* ignore */ }
  }, [key]);
  const save = (v: T) => {
    setVal(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ }
  };
  return [val, save];
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const [tab, setTab] = useState<Tab>("goals");
  const [progress, setProgress] = useStored<GoalProgress>("ajukti-admin-goals", {});
  const [leads, setLeads] = useStored<Lead[]>("ajukti-admin-leads", SEED_LEADS);
  const [draftProjects, setDraftProjects] = useStored<DraftProject[]>("ajukti-admin-projects", []);

  if (!authed) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-5 pt-24">
        <form
          className="glass w-full max-w-sm p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (ADMIN_PASSWORD && pw === ADMIN_PASSWORD) setAuthed(true);
            else { setErr(true); setPw(""); }
          }}
        >
          <h1 className="text-2xl font-semibold">Admin <em className="font-serif italic">panel</em></h1>
          <p className="mt-2 text-sm text-white/60">Internal team access. Goals, member work and lead tracking.</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setErr(false); }}
            placeholder="Admin password"
            aria-label="Admin password"
            className="field"
            autoFocus
          />
          {err && <p className="mt-2 text-sm text-orange">Wrong password. Try again.</p>}
          <button type="submit" className="btn btn-cta mt-4 w-full">Enter</button>
          <p className="mt-4 text-xs text-white/40">Note: this is a static site — the gate keeps the panel off public pages, but it is not server-side security. Keep the password in the team vault.</p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] px-5 pb-24 pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold sm:text-4xl">Admin <em className="font-serif italic text-cyan">panel</em></h1>
            <p className="mt-1 text-sm text-white/55">{site.name} · internal team view · saved in your browser only</p>
          </div>
          <button onClick={() => setAuthed(false)} className="btn btn-ghost btn-sm">Lock panel</button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {(["goals", "team", "projects", "leads"] as Tab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t ? "bg-gradient-to-r from-violet to-blue text-white" : "border border-white/15 text-white/70 hover:border-cyan"}`}
            >
              {t === "goals" ? "Company goals" : t === "team" ? "Team & member work" : t === "projects" ? "Portfolio" : "Leads & requests"}
            </button>
          ))}
        </div>

        {tab === "goals" && <GoalsTab progress={progress} onChange={setProgress} />}
        {tab === "team" && <TeamTab />}
        {tab === "projects" && <ProjectsTab drafts={draftProjects} onChange={setDraftProjects} />}
        {tab === "leads" && <LeadsTab leads={leads} onChange={setLeads} />}
      </div>
    </div>
  );
}

function GoalsTab({ progress, onChange }: { progress: GoalProgress; onChange: (v: GoalProgress) => void }) {
  const update = (g: Goal, pct: number, note: string) => {
    onChange({ ...progress, [g.title]: { pct, note, updated: new Date().toISOString().slice(0, 10) } });
  };
  return (
    <ul className="mt-8 space-y-4">
      {goals.map((g) => {
        const p = progress[g.title];
        return (
          <li key={g.title} className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold">{g.title}</h2>
                <p className="mt-1 text-sm text-white/60">{g.desc}</p>
                <p className="mt-2 text-sm font-semibold text-cyan">{g.owner}</p>
              </div>
              <div className="w-full sm:w-52">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Progress</span>
                  <span>{p?.pct ?? 0}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet to-cyan transition-all" style={{ width: `${p?.pct ?? 0}%` }} />
                </div>
                <div className="mt-3 flex gap-2">
                  <input
                    type="range" min="0" max="100" step="5"
                    value={p?.pct ?? 0}
                    onChange={(e) => update(g, Number(e.target.value), p?.note ?? "")}
                    className="min-w-0 flex-1 accent-cyan"
                    aria-label={`Progress for ${g.title}`}
                  />
                  <span className="text-xs text-white/50">{p?.updated ? `updated ${p.updated}` : "not yet updated"}</span>
                </div>
                <input
                  value={p?.note ?? ""}
                  onChange={(e) => update(g, p?.pct ?? 0, e.target.value)}
                  placeholder="Quick status note for the team…"
                  className="field !mt-2 min-h-11 text-sm"
                />
              </div>
            </div>
          </li>
        );
      })}
      <li className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-white/50">
        Tip: set each goal at 100% when it ships, and add a note with the real numbers. Public versions of these goals live on <a className="underline decoration-cyan" href="/about">/about</a>.
      </li>
    </ul>
  );
}

function TeamTab() {
  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-2">
      {team.map(([name, role, ini, duty]) => {
        const w = teamWork.find((t) => t.ini === ini);
        return (
          <li key={name} className="card p-6">
            <div className="flex items-center gap-4">
              {teamPhotos.includes(ini)
                ? <img src={`${BP}/team/${ini}.jpg`} alt={name} className="h-14 w-14 rounded-full object-cover" />
                : <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-violet to-blue font-serif text-xl italic text-white">{ini}</div>}
              <div>
                <h2 className="text-lg font-semibold">
                  {w?.link
                    ? <a href={w.link} target="_blank" rel="noopener" className="underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan">{name}</a>
                    : name}
                </h2>
                <p className="text-sm font-semibold text-violet">{role}</p>
                {w?.link && <p className="text-xs text-white/40">Personal portfolio →</p>}
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60">{duty}</p>
            {w && (
              <>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-white/40">Focus areas</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {w.areas.map((a) => <li key={a} className="rounded-full bg-white/10 px-3 py-1 text-xs">{a}</li>)}
                </ul>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-white/40">Currently working on</p>
                <p className="mt-1 text-sm text-white/75">{w.now}</p>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectsTab({ drafts, onChange }: { drafts: DraftProject[]; onChange: (v: DraftProject[]) => void }) {
  const [d, setD] = useState({ title: "", status: "In progress" as DraftProject["status"], url: "", note: "" });
  const add = () => {
    if (!d.title.trim()) return;
    onChange([{ ...d, title: d.title.trim(), url: d.url.trim(), note: d.note.trim(), added: new Date().toISOString().slice(0, 10) }, ...drafts]);
    setD({ title: "", status: "In progress", url: "", note: "" });
  };
  const remove = (i: number) => onChange(drafts.filter((_, x) => x !== i));
  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold">Published on <a className="text-cyan underline" href="/portfolio" target="_blank" rel="noopener">/portfolio</a></h2>
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.title} className="card p-5">
            <div className="flex items-center gap-3">
              <img src={`${BP}/work/${p.images[0].src.split("/").pop()}`} alt="" className="h-12 w-20 rounded-lg object-cover" />
              <div>
                <p className="font-semibold">{p.title} <span className="ml-2 text-xs text-white/45">{p.status} · {p.year}</span></p>
                <p className="mt-0.5 text-sm text-white/55">{p.summary}</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-white/40">Edit in <code className="rounded bg-white/10 px-1.5 py-0.5">src/lib/site.ts → projects</code> to change it on the live page.</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-lg font-semibold">Pipeline (this browser)</h2>
      <form className="card mt-3 grid gap-3 p-5 sm:grid-cols-[1.4fr_1fr_1.4fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); add(); }}>
        <input className="field !mt-0" placeholder="Project title *" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} aria-label="Project title" />
        <select className="field !mt-0" value={d.status} onChange={(e) => setD({ ...d, status: e.target.value as DraftProject["status"] })} aria-label="Project status">
          {["In progress", "Live", "Not shown"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <input className="field !mt-0" placeholder="URL / link (optional)" value={d.url} onChange={(e) => setD({ ...d, url: e.target.value })} aria-label="Project URL" />
        <input className="field !mt-0" placeholder="Internal note" value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} aria-label="Internal note" />
        <button type="submit" className="btn btn-cta btn-sm">Add</button>
      </form>
      <ul className="mt-4 space-y-3">
        {drafts.length === 0 && <li className="rounded-2xl border border-dashed border-white/15 p-5 text-sm text-white/50">No pipeline items yet. Add one above; when a project is finished and ready to publish, add it to <code className="rounded bg-white/10 px-1.5 py-0.5">src/lib/site.ts → projects</code> so it appears on /portfolio for everyone.</li>}
        {drafts.map((p, i) => (
          <li key={i} className="card flex flex-wrap items-center gap-3 p-5">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{p.title} <span className="ml-2 text-xs text-white/45">added {p.added}</span></p>
              {p.url && <a className="text-sm text-cyan underline" href={p.url} target="_blank" rel="noopener">{p.url}</a>}
              {p.note && <p className="mt-1 text-xs text-white/45">{p.note}</p>}
            </div>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${p.status === "Live" ? "border-green-400/60 text-green-400" : p.status === "In progress" ? "border-cyan/50 text-cyan" : "border-white/15 text-white/35"}`}>{p.status}</span>
            <button onClick={() => remove(i)} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/50 hover:border-red-400/60 hover:text-red-300">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STATUSES: Lead["status"][] = ["New", "Consulted", "Quoted", "Won", "Lost"];
const STATUS_STYLE: Record<Lead["status"], string> = {
  New: "border-white/30 text-white/80",
  Consulted: "border-cyan/50 text-cyan",
  Quoted: "border-blue/50 text-blue",
  Won: "border-green-400/60 text-green-400",
  Lost: "border-white/15 text-white/35 line-through",
};

function LeadsTab({ leads, onChange }: { leads: Lead[]; onChange: (v: Lead[]) => void }) {
  const [draft, setDraft] = useState({ name: "", business: "", service: "" });
  const counts = useMemo(() => {
    const c: Record<Lead["status"], number> = { New: 0, Consulted: 0, Quoted: 0, Won: 0, Lost: 0 };
    for (const l of leads) c[l.status]++;
    return c;
  }, [leads]);

  const addLead = () => {
    if (!draft.name.trim()) return;
    const l: Lead = {
      id: `L-${String(leads.length + 1).padStart(3, "0")}`,
      name: draft.name.trim(),
      business: draft.business.trim() || "—",
      service: draft.service.trim() || "Not specified",
      status: "New",
      date: new Date().toISOString().slice(0, 10),
    };
    onChange([l, ...leads]);
    setDraft({ name: "", business: "", service: "" });
  };

  const setStatus = (id: string, status: Lead["status"]) =>
    onChange(leads.map((l) => (l.id === id ? { ...l, status } : l)));

  const removeLead = (id: string) => onChange(leads.filter((l) => l.id !== id));

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <span key={s} className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLE[s]}`}>
            {s} · {counts[s]}
          </span>
        ))}
      </div>

      <form className="card mt-4 grid gap-3 p-5 sm:grid-cols-[1fr_1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); addLead(); }}>
        <input className="field !mt-0" placeholder="Contact name *" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} aria-label="Contact name" />
        <input className="field !mt-0" placeholder="Business" value={draft.business} onChange={(e) => setDraft({ ...draft, business: e.target.value })} aria-label="Business" />
        <input className="field !mt-0" placeholder="Service (e.g. Messenger Automation)" value={draft.service} onChange={(e) => setDraft({ ...draft, service: e.target.value })} aria-label="Service" />
        <button type="submit" className="btn btn-cta btn-sm">Add lead</button>
      </form>

      <ul className="mt-4 space-y-3">
        {leads.length === 0 && <li className="rounded-2xl border border-dashed border-white/15 p-6 text-sm text-white/50">No leads yet. Add your first one above — it saves to this browser.</li>}
        {leads.map((l) => (
          <li key={l.id} className="card grid gap-3 p-5 sm:grid-cols-[1fr_auto_auto_auto_auto] sm:items-center">
            <div>
              <p className="font-semibold">{l.name} <span className="ml-2 text-xs text-white/45">{l.id} · {l.date}</span></p>
              <p className="mt-1 text-sm text-white/60">{l.business} · {l.service}</p>
              {l.note && <p className="mt-1 text-xs text-white/45">{l.note}</p>}
            </div>
            <select
              value={l.status}
              onChange={(e) => setStatus(l.id, e.target.value as Lead["status"])}
              aria-label={`Status for ${l.name}`}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${STATUS_STYLE[l.status]}`}
            >
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => removeLead(l.id)} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/50 hover:border-red-400/60 hover:text-red-300" aria-label={`Remove ${l.name}`}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-white/40">Leads and goal progress are stored only in this browser (localStorage). Use a team channel or sheet as the source of truth across members.</p>
    </div>
  );
}
