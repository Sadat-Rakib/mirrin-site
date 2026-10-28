import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";

import { CATEGORIES, PROJECTS, type Category, type Project } from "@/data/projects";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "All Work — MIRRIN" },
      { name: "description", content: "Selected websites, apps, UI/UX and motion work by MIRRIN — a digital studio based in Canada, shipping worldwide." },
      { name: "theme-color", content: "#070D2A" },
      { property: "og:title", content: "All Work — MIRRIN" },
      { property: "og:description", content: "Websites, apps, UI/UX and motion work by MIRRIN." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WorkPage,
});

const PAGE_CSS = `
.wk{background:#070D2A;color:#F5EEE4;font-family:'Manrope',system-ui,sans-serif;min-height:100vh}
.wk ::selection{background:#F8E852;color:#101A5C}
.wk-d{font-family:'Anton',Impact,sans-serif;font-weight:400;text-transform:uppercase}
.wk-top{position:sticky;top:0;z-index:20;backdrop-filter:blur(14px);background:rgba(7,13,42,.78);border-bottom:1px solid rgba(255,255,255,.08)}
.wk-logo svg{height:15px;width:auto;display:block}
.wk-logo svg *{transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
.wk-logo:hover svg .m{transform:translateY(-12%)}
.wk-logo:hover svg .r1{transform:rotate(-8deg)}
.wk-logo:hover svg .r2{transform:scale(1.12)}
.wk-pill{display:inline-flex;align-items:center;gap:.7em;background:#F8E852;color:#101A5C;border-radius:999px;padding:.75em 1.4em;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;transition:transform .4s cubic-bezier(.34,1.56,.64,1),background .3s}
.wk-pill:hover{background:#FC6A4B;color:#fff;transform:scale(1.05) rotate(-2deg)}
@keyframes wk-marquee{to{transform:translateX(-50%)}}
.wk-mq{overflow:hidden;white-space:nowrap;border-block:1px solid rgba(255,255,255,.08)}
.wk-mq-in{display:inline-block;animation:wk-marquee 28s linear infinite;will-change:transform}
.wk-mq-in span{font-family:'Anton',Impact,sans-serif;font-size:clamp(38px,6vw,84px);line-height:1.25;text-transform:uppercase;color:transparent;-webkit-text-stroke:1.5px rgba(245,238,228,.4);padding:0 .35em}
.wk-mq-in b{color:#F8E852;-webkit-text-stroke:0;font-family:'Manrope',sans-serif;font-size:.5em;vertical-align:.5em}
@media (prefers-reduced-motion:reduce){.wk-mq-in{animation:none}}
.wk-chip{border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:.7em 1.25em;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#F5EEE4;transition:background .3s,color .3s,transform .35s cubic-bezier(.34,1.56,.64,1),border-color .3s;white-space:nowrap}
.wk-chip small{font-weight:700;opacity:.55;margin-left:.5em;letter-spacing:.05em}
.wk-chip:hover{border-color:#F8E852;transform:translateY(-2px)}
.wk-chip.on{background:#F5EEE4;color:#0B1233;border-color:#F5EEE4}
.wk-chip.on small{opacity:.7}
@keyframes wk-grid-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.wk-grid{animation:wk-grid-in .55s cubic-bezier(.2,.8,.2,1)}
.wk-card{display:block;break-inside:avoid;margin-bottom:26px;opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}
.wk-card.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.wk-card{opacity:1;transform:none;transition:none}}
.wk-media{position:relative;overflow:hidden;border-radius:14px;background:#0B1233;border:1px solid rgba(255,255,255,.08);transform:translateZ(0)}
.wk-media::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(7,13,42,.55));opacity:0;transition:opacity .45s}
.wk-card:hover .wk-media::after{opacity:1}
.wk-media img,.wk-media video{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.01);transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.wk-card:hover .wk-media img,.wk-card:hover .wk-media video{transform:scale(1.05)}
.wk-cover{position:absolute;inset:0;display:grid;place-items:center}
.wk-cover b{font-family:'Anton',Impact,sans-serif;font-size:clamp(64px,9vw,120px);color:rgba(245,238,228,.16)}
.wk-cat{position:absolute;left:14px;top:14px;z-index:2;background:rgba(7,13,42,.72);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);color:#F5EEE4;border-radius:999px;padding:.45em .9em;font-size:10px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.wk-play{position:absolute;left:50%;top:50%;z-index:3;background:#F8E852;color:#101A5C;border-radius:999px;padding:1.1em 1.5em;font-size:12px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;opacity:0;transform:translate(-50%,-40%) scale(.9);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1);white-space:nowrap;box-shadow:0 12px 38px rgba(0,0,0,.25)}
.wk-card:hover .wk-play,.wk-card:focus-within .wk-play{opacity:1;transform:translate(-50%,-50%) scale(1)}
.wk-media video{opacity:0;transition:opacity .4s ease}
.wk-media video.playing{opacity:1}
.wk-meta-cat{font-size:11px!important;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#F8E852!important;margin:5px 0 0!important}
@media (hover:none){.wk-play{top:auto;left:auto;right:12px;bottom:12px;opacity:1;transform:none;padding:.7em 1em;font-size:10px}.wk-card:hover .wk-play{transform:none}}
.wk-meta{display:flex;align-items:baseline;justify-content:space-between;gap:1em;padding:14px 4px 0}
.wk-meta h3{margin:0;font-size:22px;letter-spacing:.01em}
.wk-meta .go{color:#F8E852;font-weight:800;transition:transform .35s cubic-bezier(.34,1.56,.64,1);display:inline-block}
.wk-card:hover .go{transform:translate(4px,-2px)}
.wk-meta p{margin:4px 0 0;font-size:13.5px;line-height:1.5;color:rgba(245,238,228,.62)}
.wk-card.nolink{cursor:default}
.wk-foot{border-top:1px solid rgba(255,255,255,.08);margin-top:70px}
`;

// Geometric MIRRIN wordmark — same letterforms as the home page footer mark.
function Wordmark() {
  return (
    <a className="wk-logo" href="/" aria-label="MIRRIN home">
      <svg viewBox="0 0 126 30" aria-hidden="true">
        <g fill="#F5EEE4">
          <path className="m" d="M0 30V0h7l6 11L19 0h7v30h-7V14l-6 11-6-11v16z" />
          <path className="r1" fillRule="evenodd" d="M44 30V0h11.5a7 7 0 0 1 0 14h-4.1L62.5 30h-7.4l-8-13.4h-3.1V30zM48 6.5h7a2.5 2.5 0 0 1 0 5h-7z" />
          <rect x="90" width="8" height="30" />
          <path className="n" d="M103 30V0h7.5l8 18.5V0h7.5v30h-7.5l-8-18.5V30z" />
        </g>
        <rect x="31" width="8" height="30" fill="#F8E852" />
        <path className="r2" fillRule="evenodd" fill="#FC6A4B" d="M67 30V0h11.5a7 7 0 0 1 0 14h-4.1L85.5 30h-7.4l-8-13.4h-3.1V30zM71 6.5h7a2.5 2.5 0 0 1 0 5h-7z" />
      </svg>
    </a>
  );
}

// Deterministic gradient for entries without a screenshot yet.
const COVERS: [string, string][] = [
  ["#1747D6", "#0B1233"],
  ["#FC6A4B", "#3A0F2E"],
  ["#8A2B90", "#101A5C"],
  ["#0F379E", "#070D2A"],
  ["#F25AA8", "#101A5C"],
  ["#F8E852", "#1747D6"],
];
function coverFor(id: string): [string, string] {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return COVERS[h % COVERS.length] ?? COVERS[0]!;
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Screenshot with optional hover-to-play recording, mounted only when on screen. */
function ProjectMedia({ project }: { project: Project }) {
  const { image, video, name } = project;
  const [onScreen, setOnScreen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!video) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setOnScreen(entries.some((e) => e.isIntersecting)),
      { rootMargin: "120px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [video]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const sync = () => {
      if (hovered && onScreen && document.visibilityState === "visible") v.play().catch(() => {});
      else { v.pause(); if (v.readyState) v.currentTime = 0; }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [hovered, onScreen]);

  const hasImage = Boolean(image);
  const [c1, c2] = coverFor(project.id);

  return (
    <div
      className="wk-media"
      ref={wrapRef}
      style={{ aspectRatio: project.tall ? "3 / 3.8" : "4 / 3" }}
      onMouseEnter={video ? () => setHovered(true) : undefined}
      onMouseLeave={video ? () => setHovered(false) : undefined}
    >
      <span className="wk-cat">{project.category}</span>
      <span className="wk-play" aria-hidden="true">VIEW ↗</span>
      {hasImage ? (
        <img src={image} alt={`${name} — website preview`} loading="lazy" decoding="async" />
      ) : (
        <div className="wk-cover" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
          <b>{name.charAt(0)}</b>
        </div>
      )}
      {video && onScreen && (
        <video
          ref={videoRef}
          src={video}
          poster={image || undefined}
          muted
          loop
          playsInline
          preload="none"
          className={hovered && onScreen ? "playing" : undefined}
          style={{ position: "absolute", inset: 0 }}
        />
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const ref = useReveal<HTMLDivElement>();
  const inner = (
    <>
      <ProjectMedia project={project} />
      <div className="wk-meta">
        <div>
          <h3 className="wk-d" style={{ fontSize: 20 }}>
            {project.name}
          </h3>
          <p className="wk-meta-cat">{project.category}</p>
          <p>{project.blurb}</p>
        </div>
        {project.url ? (
          <span className="go" aria-hidden="true">
            ↗
          </span>
        ) : null}
      </div>
    </>
  );

  const cls = `wk-card${project.url ? "" : " nolink"}`;
  return (
    <div ref={ref} className={cls}>
      {project.url ? (
        <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} — visit live site`}>
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  );
}

function WorkPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const projects = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <div className="wk">
      <style>{PAGE_CSS}</style>

      <header className="wk-top">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Wordmark />
          <nav className="flex items-center gap-3 sm:gap-5">
            <a
              href="/"
              className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#F5EEE4]/70 transition-colors hover:text-[#F5EEE4]"
            >
              Home
            </a>
            <a className="wk-pill" href="/#contact">
              Start a project <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        <section className="pt-16 pb-10 sm:pt-24">
          <p className="flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.3em] text-[#FC6A4B]">
            <span className="inline-block h-[2px] w-8 bg-current opacity-60" aria-hidden="true" />
            MIRRIN · Portfolio
          </p>
          <h1 className="wk-d mt-4 text-[clamp(56px,11vw,150px)] leading-[0.86]" style={{ margin: 0 }}>
            All Work
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#F5EEE4]/70">
            Websites, apps, UI/UX and motion — shipped for founders and teams across Canada and
            worldwide. Hover a project to see it move; click through for the live site.
          </p>
        </section>

        <div className="wk-mq" aria-hidden="true">
          <div className="wk-mq-in">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>
                Selected Work <b>●</b> Digital You Can Feel <b>●</b> Selected Work <b>●</b> Built To
                Ship <b>●</b>{" "}
              </span>
            ))}
          </div>
        </div>

        <section className="py-10">
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={filter === cat}
                  className={`wk-chip${filter === cat ? " on" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                  <small>{count}</small>
                </button>
              );
            })}
          </div>

          <div key={filter} className="wk-grid mt-10 columns-1 gap-6 sm:columns-2 xl:columns-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      </main>

      <footer className="wk-foot">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <p className="wk-d text-[clamp(30px,4.5vw,56px)] leading-none" style={{ margin: 0 }}>
            Have something in mind?
          </p>
          <a className="wk-pill" href="/#contact">
            Start a project <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5EEE4]/45 sm:px-8">
          <span>© 2026 MIRRIN — digital you can feel</span>
          <span>Canada · Worldwide</span>
        </div>
      </footer>
    </div>
  );
}
