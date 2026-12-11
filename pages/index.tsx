import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faEnvelope } from "@fortawesome/pro-duotone-svg-icons";
import { Typed } from "@/components/Typed";
import { Lightbox } from "@/components/Lightbox";
import { ContactForm } from "@/components/ContactForm";
import { BrandIcon } from "@/components/Icons";
import { gallery, pastProjects, process as steps, projects, roleGroups, services, site, skills } from "@/data/site";
import type { Photo } from "@/data/site";

const tilt = [-2.2, 1.4, -1, 2, -1.6, 0.8, 1.8, -0.6];
const rot = (i: number) => ({ transform: `rotate(${tilt[i % tilt.length]}deg)` });

const notes = [
  "bg-[#f6e27a] text-[#3b3200]",
  "bg-[#9fe0c9] text-[#06352a]",
  "bg-[#f3b4c4] text-[#4a1226]",
];

function Tape({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg] bg-white/15 backdrop-blur-[1px] ${className}`} />;
}

function Heading({ children, note }: { children: React.ReactNode; note: string }) {
  return (
    <div className="mb-10 mt-24">
      <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{children}</h2>
      <p className="mt-1 font-hand text-2xl text-primary sm:text-3xl">{note}</p>
    </div>
  );
}

export default function Home() {
  const [preview, setPreview] = useState<Photo | null>(null);
  const years = new Date().getFullYear() - site.codingSince;
  return (
    <>
      <Head>
        <title>{site.name} | Web developer</title>
        <meta name="description" content={site.tagline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0d0d0d" />
        <meta property="og:title" content={`${site.name} | Web developer`} />
        <meta property="og:description" content={site.tagline} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>

      <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(hsl(0_0%_100%/0.07)_1px,transparent_1px)] [background-size:22px_22px]">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="font-hand text-3xl font-semibold">huckinb</span>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#built" className="hidden hover:text-foreground sm:inline">Built</a>
            <a href="#day-job" className="hidden hover:text-foreground sm:inline">Day job</a>
            <a href="#photos" className="hidden hover:text-foreground sm:inline">Photos</a>
            <a href="#hello" className="rounded-full bg-primary px-4 py-1.5 font-semibold text-primary-foreground">Say hello</a>
          </nav>
        </header>

        <main className="mx-auto max-w-6xl px-5 pb-24">
          {/* HERO */}
          <section className="grid items-center gap-10 pt-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-hand text-3xl text-primary">hi, I&apos;m</p>
              <h1 className="text-6xl font-extrabold leading-[0.92] tracking-tighter sm:text-8xl">
                Brandon
                <br />
                Huckin
              </h1>
              <svg aria-hidden viewBox="0 0 300 14" className="mt-3 h-3 w-64 text-primary">
                <path d="M2 9 C 60 2, 120 13, 180 6 S 270 4, 298 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <p className="mt-8 text-2xl font-semibold sm:text-3xl">
                I build <Typed words={site.words} />
              </p>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">{site.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#hello" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Start a project</a>
                <a href="#built" className="rounded-full border px-6 py-3 transition-colors hover:border-primary hover:text-primary">See what I&apos;ve built</a>
              </div>
            </div>

            <div className="relative mx-auto h-[26rem] w-full max-w-md">
              <figure className="absolute left-0 top-4 w-60 bg-white p-2 pb-9 shadow-xl shadow-black/50" style={{ transform: "rotate(-2deg)" }}>
                <button type="button" onClick={() => setPreview(gallery[0])} aria-label="View larger: {gallery[0].caption}" className="relative block aspect-[4/3] w-full cursor-zoom-in">
                  <Image src={gallery[0].src} alt={gallery[0].caption} fill sizes="240px" className="object-cover" priority />
                </button>
                <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-xl text-[#222]">24 hour race crew</figcaption>
              </figure>
              <figure className="absolute right-0 top-32 w-56 bg-white p-2 pb-9 shadow-xl shadow-black/50" style={{ transform: "rotate(1.5deg)" }}>
                <button type="button" onClick={() => setPreview(gallery[1])} aria-label="View larger: {gallery[1].caption}" className="relative block aspect-[4/3] w-full cursor-zoom-in">
                  <Image src={gallery[1].src} alt={gallery[1].caption} fill sizes="224px" className="object-cover" />
                </button>
                <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-xl text-[#222]">F1 weekend, Silverstone</figcaption>
              </figure>
              <div className="absolute bottom-0 left-6 w-44 bg-[#f6e27a] p-4 font-hand text-2xl leading-6 text-[#3b3200] shadow-xl shadow-black/50" style={{ transform: "rotate(-3deg)" }}>
                open for client work!
              </div>
              <div className="absolute bottom-4 right-6 flex h-24 w-24 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-primary text-center font-mono text-[10px] uppercase leading-tight text-primary">
                <span className="text-xl font-bold">{years}</span>yrs coding
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="mt-24 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <div key={s.title} className={`relative p-6 shadow-xl shadow-black/40 ${notes[i % notes.length]}`} style={rot(i + 3)}>
                <Tape />
                <FontAwesomeIcon icon={s.icon} className="h-6 w-6 opacity-80" />
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-80">{s.blurb}</p>
                <ul className="mt-3 space-y-0.5 font-hand text-xl leading-5">
                  {s.points.map((p) => <li key={p}>- {p}</li>)}
                </ul>
              </div>
            ))}
          </section>
          <p className="mx-auto mt-10 max-w-2xl text-center font-hand text-2xl leading-7 text-muted-foreground">Tell me what you need and I&apos;ll come back with a plan and a price before any work starts. I can build it, deploy it and host it for you.</p>

          {/* PROJECTS */}
          <div id="built" className="scroll-mt-8"><Heading note="the stuff I'm proudest of">Things I&apos;ve built</Heading></div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => {
              const card = (
                <div className="group relative h-full rounded-md border bg-card p-3 shadow-xl shadow-black/40 transition-transform duration-300 hover:!rotate-0 hover:-translate-y-1" style={rot(i)}>
                  <Tape />
                  <div className="grid-lines relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded border bg-background">
                    {p.image ? <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="400px" className="object-cover" /> : <FontAwesomeIcon icon={p.icon} className="h-10 w-10 text-primary/80" />}
                  </div>
                  <div className="px-1 pb-1 pt-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-bold">{p.name}</h3>
                      {p.href ? <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="mt-1.5 h-3.5 w-3.5 text-muted-foreground group-hover:text-primary" /> : <span className="mt-1 font-hand text-lg text-primary">private</span>}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => <span key={t} className="rounded-full border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{t}</span>)}
                    </div>
                  </div>
                </div>
              );
              return p.href ? <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="block">{card}</a> : <div key={p.name}>{card}</div>;
            })}
          </div>

          <Heading note="before all that, in the archives">Previously built</Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {pastProjects.map((p, i) => (
              <div key={p.name} className="relative bg-[#f4efe4] p-6 text-[#222] shadow-xl shadow-black/40" style={rot(i + 5)}>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <span className="font-hand text-xl text-[#8a5a00]">{p.period}</span>
                </div>
                <p className="mt-2 text-sm text-[#444]">{p.blurb}</p>
                <p className="mt-3 font-mono text-[11px] text-[#666]">{p.tags.join(" / ")}</p>
              </div>
            ))}
          </div>

          {/* ABOUT + DAY JOB */}
          <div id="day-job" className="scroll-mt-8"><Heading note="the other half of my week">Day job &amp; history</Heading></div>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I&apos;m Brandon, a developer from Oxfordshire. I started building things around {site.codingSince} and haven&apos;t stopped since: websites,
                Discord bots, and the tools communities end up needing.
              </p>
              <p>
                Since 2025 I&apos;ve worked at Kart Silverstone, as Duty Manager, marshal trainer, first aider and sometimes coach. Running a live track
                means communicating clearly, staying calm under pressure and keeping people safe, and I bring the same approach to client projects.
              </p>
              <p>When I left The Light in Banbury I still held the staff bowling record (197), which I&apos;m told is irrelevant to web development.</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {skills.map((s) => <span key={s} className="rounded-full border px-2.5 py-1 font-mono text-xs">{s}</span>)}
              </div>
            </div>
            <ol className="relative space-y-5 border-l-2 border-dashed border-primary/40 pl-6">
              {roleGroups.map((g) => (
                <li key={g.org} className="relative">
                  <span className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-semibold">
                      {g.href ? <a href={g.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{g.org}</a> : g.org}
                    </p>
                    <span className="font-hand text-xl text-primary">{g.period}</span>
                  </div>
                  <ul className="mt-2 space-y-3 border-l border-dashed pl-4">
                    {g.roles.map((r) => (
                      <li key={r.role}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className="text-sm font-medium">{r.role}</p>
                          {r.period && g.roles.length > 1 && <span className="font-mono text-xs text-muted-foreground">{r.period}</span>}
                        </div>
                        <p className="text-sm text-muted-foreground">{r.note}</p>
                        {r.links && (
                          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
                            {r.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">{l.label} ↗</a>)}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((p, i) => (
              <li key={p.step} className="rounded-md border border-dashed p-5">
                <span className="font-hand text-3xl text-primary">{i + 1}.</span>
                <p className="text-lg font-bold">{p.title}</p>
                <p className="text-sm text-muted-foreground">{p.blurb}</p>
              </li>
            ))}
          </ol>

          {/* PHOTOS */}
          <div id="photos" className="scroll-mt-8"><Heading note="not all of it is at a desk">Behind the scenes</Heading></div>
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {gallery.map((g, i) => (
              <figure key={g.src} className="relative mb-8 break-inside-avoid bg-white p-2 shadow-xl shadow-black/50 transition-transform duration-300 hover:-translate-y-1">
                <button type="button" onClick={() => setPreview(g)} aria-label={`View larger: ${g.caption}`} className="block w-full cursor-zoom-in">
                  <Image src={g.src} alt={`${g.event}: ${g.caption}`} width={g.width} height={g.height} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                </button>
                <figcaption className="px-1 pt-2 text-[#222]">
                  <span className="block font-hand text-2xl leading-6">{g.caption}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#777]">{g.event}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* CONTACT */}
          <div id="hello" className="scroll-mt-8"><Heading note="I reply quicker than you'd think">Say hello</Heading></div>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="space-y-5">
              <p className="text-lg text-muted-foreground">
                Got a project in mind? Tell me what you&apos;re building and I&apos;ll come back with a plan, a timeline and a price.
              </p>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-mono text-sm hover:text-primary">
                <FontAwesomeIcon icon={faEnvelope} fixedWidth className="text-primary" /> {site.email}
              </a>
              <div className="flex gap-4">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-muted-foreground hover:text-primary">
                    <BrandIcon name={s.icon as "github" | "x" | "discord" | "linkedin"} className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
            <div className="relative rounded-md border bg-card p-6 shadow-xl shadow-black/40" style={rot(2)}>
              <Tape />
              <ContactForm />
            </div>
          </div>
        </main>

        <footer className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-8 font-mono text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <p className="font-hand text-xl">made in Oxfordshire</p>
        </footer>
        <Lightbox photo={preview} onClose={() => setPreview(null)} />
      </div>
    </>
  );
}
