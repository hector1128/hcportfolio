"use client";

import { useId, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "framer-motion";

export type Project = {
  id: string;
  title: string;
  blurb: string;
  hero: StaticImageData;
  tags: string[];
  stack: string[];
  links?: { live?: string; repo?: string; case?: string };
  year?: string;
};

/* Shared link buttons. The "Code" button previously rendered
   text-brand on bg-brand — brown on brown, so the label was invisible.
   It is now a proper outline button. */
function ProjectLinks({
  links,
  className = "",
}: {
  links?: Project["links"];
  className?: string;
}) {
  if (!links?.live && !links?.repo) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-brand
                     bg-brand px-4 py-2.5 font-medium text-on-brand transition hover:opacity-95
                     focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2
                     focus-visible:ring-offset-canvas focus-visible:outline-none sm:flex-none"
        >
          Try ↗
        </a>
      )}
      {links.repo && (
        <a
          href={links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-brand
                     bg-surface-raised px-4 py-2.5 font-medium text-brand transition hover:bg-brand/10
                     focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2
                     focus-visible:ring-offset-canvas focus-visible:outline-none sm:flex-none"
        >
          Code ↗
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.slice(0, 6).map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-surface-raised px-2.5 py-1 text-xs text-brand ring-1 ring-brand/15"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/* ============================================================
   Mobile: accordion. Tapping a card expands it in place.
   The previous model promoted a card to a "featured" slot at the
   top of the page — off-screen and invisible on a phone.
   ============================================================ */
function MobileList({
  projects,
  transition,
}: {
  projects: Project[];
  transition: Transition;
}) {
  const [openId, setOpenId] = useState<string | undefined>(projects[0]?.id);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-4 md:hidden">
      {projects.map((p) => {
        const open = p.id === openId;
        const panelId = `${baseId}-${p.id}`;
        return (
          <article
            key={p.id}
            className="overflow-hidden rounded-2xl bg-surface ring-1 ring-brand/10"
          >
            <button
              onClick={() => setOpenId(open ? undefined : p.id)}
              aria-expanded={open}
              aria-controls={panelId}
              className="flex w-full cursor-pointer items-center gap-3 p-3 text-left
                         focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none
                         active:bg-brand/5"
            >
              <div className="w-20 shrink-0 overflow-hidden rounded-lg bg-surface-raised">
                <Image
                  src={p.hero}
                  alt=""
                  className="block h-auto w-full"
                  sizes="80px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold text-brand-strong">
                  {p.title}
                </h2>
                {p.year && (
                  <p className="text-xs text-brand">{p.year}</p>
                )}
              </div>
              {/* affordance — the deck cards previously gave no hint
                  that they were interactive at all */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
                className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={transition}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 px-3 pb-4">
                    <div className="w-full overflow-hidden rounded-xl bg-surface-raised ring-1 ring-brand/10">
                      <Image
                        src={p.hero}
                        alt={p.title}
                        className="block h-auto w-full"
                        sizes="90vw"
                      />
                    </div>
                    <p className="text-brand">{p.blurb}</p>
                    <Tags tags={p.tags} />
                    <ProjectLinks links={p.links} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}

function DesktopDeck({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(projects[0]?.id);
  return (
    <div className="hidden md:block">
      {/* Overlapping panels reserve the tallest detail height, so the grid
          below stays still even when the incoming description is longer. */}
      <section aria-label="Featured project" className="mb-8 grid rounded-2xl border border-brand/25 bg-surface p-6">
        {projects.map((p) => {
          const active = p.id === selected;
          return (
            <article key={p.id} inert={!active} aria-hidden={!active}
              className={`col-start-1 row-start-1 grid grid-cols-2 items-start gap-6 transition-opacity duration-300 motion-reduce:transition-none ${active ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}>
              <Image src={p.hero} alt={`${p.title} screenshot`} sizes="(min-width: 1200px) 550px, 48vw" className="block h-auto w-full rounded-lg" />
              <div>
                <p className="text-xs tracking-widest text-brand">{p.year}</p>
                <h2 className="my-2 text-h2 font-medium text-brand-strong">{p.title}</h2>
                <p className="mb-4 text-ink">{p.blurb}</p>
                <Tags tags={p.tags} />
                <ProjectLinks links={p.links} className="mt-4" />
              </div>
            </article>
          );
        })}
      </section>
      <div role="group" aria-label="Select a featured project" className="grid grid-cols-2 gap-5 lg:grid-cols-3">
        {projects.map((p) => (
          <button key={p.id} aria-pressed={selected === p.id} onClick={() => setSelected(p.id)}
            className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-brand/20 bg-surface text-left transition-colors hover:border-brand/70 aria-pressed:border-brand">
            <Image src={p.hero} alt="" sizes="(min-width: 1024px) 33vw, 50vw" className="block aspect-[2/1] h-auto w-full object-cover" />
            <span className="flex w-full items-baseline justify-between gap-3 p-4">
              <span className="text-h3 font-medium text-brand-strong">{p.title}</span>
              <span className="text-xs text-brand">{p.year}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsIsland({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  return (
    <>
      <MobileList projects={projects} transition={{ duration: reduced ? 0 : 0.26, ease: "easeInOut" }} />
      <DesktopDeck projects={projects} />
    </>
  );
}
