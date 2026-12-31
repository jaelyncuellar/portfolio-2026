"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const strip: { label: string; value: string }[] = [
  { label: "Backend", value: "Python · Node.js" },
  { label: "Frontend", value: "React · TypeScript" },
  { label: "Data", value: "PostgreSQL · Redis" },
  { label: "Cloud", value: "AWS" },
];

export default function Hero() {
  return (
    <section className="relative bg-[rgb(var(--background))]">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container pt-36 md:pt-40 pb-14 text-center"
      >
        <motion.div variants={item}>
          <Image
            src="/images/jaelyn-portrait.png"
            alt="Portrait of Jaelyn Cuellar"
            width={192}
            height={192}
            priority
            className="w-24 h-24 rounded-full object-cover object-top mx-auto"
          />
        </motion.div>

        <motion.p
          variants={item}
          className="mono-label mt-7 flex items-center justify-center gap-2.5 flex-wrap"
        >
          <span>{profile.name}</span>
          <span className="text-[rgb(var(--accent))]">✦</span>
          <span>Duke CS &apos;25</span>
          <span className="text-[rgb(var(--accent))]">✦</span>
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--accent))]" />
            Open to roles
          </span>
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 mx-auto max-w-3xl font-medium tracking-[-0.025em] leading-[1.06]"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.3rem, 5.4vw, 3.6rem)",
          }}
        >
          Building products <span className="hl-pink">end to end</span> -
          backend, full stack, web.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 mx-auto max-w-xl text-[1.05rem] font-light leading-relaxed text-[rgb(var(--muted))]"
        >
          From database schema to the parts people actually see. Currently
          building websites for local businesses in Idaho. Moving to New
          York, January 2027.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 text-sm text-[rgb(var(--faint))]"
        >
          Open to New York, New Jersey, and remote US roles
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a href="#projects" className="btn-delicate">
            See selected work
          </a>
          <a href="#contact" className="btn-delicate-ghost">
            Get in touch
          </a>
          <Link
            href="/cv"
            className="text-sm text-[rgb(var(--muted))] u-link px-1"
          >
            View CV
          </Link>
        </motion.div>

        {/* skills strip — one hairline above and below, nothing else */}
        <motion.dl
          variants={item}
          className="mt-16 border-t border-b hairline py-5 grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 text-left"
        >
          {strip.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2.5 min-w-0">
              <dt className="text-sm font-medium shrink-0">{s.label}</dt>
              <dd className="text-sm text-[rgb(var(--faint))] truncate">
                · {s.value}
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* stats — quiet serif numbers on a hairline */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap justify-center gap-y-5"
        >
          {profile.stats.map((s, i) => (
            <div
              key={s.label}
              className={
                i === 0 ? "px-7" : "px-7 border-l hairline"
              }
            >
              <p
                className="font-serif-d text-[1.65rem] leading-none font-medium"
              >
                {"prefix" in s && s.prefix ? s.prefix : ""}
                {s.value.toLocaleString()}
                {s.suffix}
              </p>
              <p className="mt-2 text-xs text-[rgb(var(--faint))] leading-snug">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
