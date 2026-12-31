"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "./icons";
import ChapterHead from "./chapter-head";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "all" | ProjectCategory;

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" },
  { id: "robotics", label: "Robotics" },
];

function matches(p: Project, f: Filter) {
  return f === "all" || p.category === f;
}

/**
 * Editorial index row (Editorial Ivory style, Dec 30, 2026 redesign):
 * italic serif number, serif title with a quiet description under it,
 * tech in light gray on the right, one small pink arrow. Hairline below.
 */
function ProjectRow({ p, index }: { p: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group border-b hairline"
    >
      <div className="grid grid-cols-[2.6rem_1fr_auto] md:grid-cols-[3.2rem_1fr_auto_1.5rem] gap-x-4 md:gap-x-5 items-baseline py-5">
        <span className="font-serif-d italic text-[1.05rem] text-[#CFC9BD]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <Link href={`/projects/${p.slug}`} className="inline-block">
            <h3 className="font-serif-d font-medium text-[1.35rem] md:text-[1.45rem] leading-snug tracking-[-0.01em] group-hover:text-[rgb(var(--accent-hover))] transition-colors">
              {p.title}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-[rgb(var(--muted))] leading-relaxed max-w-2xl">
            {p.description}
          </p>
          {(p.role || p.period) && (
            <p className="mt-1.5 text-xs text-[rgb(var(--faint))]">
              {[p.role, p.period].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        <div className="hidden md:flex flex-col items-end gap-2">
          <p className="text-sm text-[rgb(var(--faint))] text-right">
            {p.tech.slice(0, 4).join(" · ")}
          </p>
          <div className="flex items-center gap-4">
            {p.site && (
              <a
                href={p.site}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))] transition-colors"
              >
                Live site
              </a>
            )}
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="text-[rgb(var(--faint))] hover:text-[rgb(var(--foreground))] transition-colors"
              >
                <GithubIcon size={16} />
              </a>
            )}
          </div>
        </div>
        <Link
          href={`/projects/${p.slug}`}
          aria-label={`${p.title} case study`}
          className="hidden md:block text-[rgb(var(--accent))] text-lg leading-none group-hover:translate-x-1 transition-transform"
        >
          →
        </Link>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => matches(p, filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <ChapterHead index="03" label="Experience" title="Selected work" />
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setFilter(t.id)}
                aria-pressed={filter === t.id}
                className={`pb-1 border-b transition-colors ${
                  filter === t.id
                    ? "border-[rgb(var(--foreground))] font-medium text-[rgb(var(--foreground))]"
                    : "border-transparent text-[rgb(var(--faint))] hover:text-[rgb(var(--foreground))]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <p className="lead mt-5 mb-4">
          Backend and full stack products, client websites, and past ML
          and perception work - selected for range and depth.
        </p>

        <div className="border-t hairline">
          {visible.map((p, i) => (
            <ProjectRow key={p.slug} p={p} index={i} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Link href="/cv" className="inline-flex items-center gap-2 font-medium u-link">
            See how this maps to my résumé
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
