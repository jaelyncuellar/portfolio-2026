import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-[rgb(var(--background))]">
      <div className="container py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b hairline">
          <div>
            <p
              className="text-3xl md:text-4xl font-medium tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {profile.name}
              <span className="text-[rgb(var(--accent))]">.</span>
            </p>
            <p className="mt-3 text-[rgb(var(--muted))] max-w-md">
              {profile.title}. 
              {/* <br></br> {profile.location}. */}
              <br></br>{" "}
              <span className="font-serif-d italic">
                <span className="text-[rgb(var(--accent))] not-italic">✦</span>{" "}
                Stay curious. Build thoughtfully.
              </span>
            </p>
          </div>
          <Link href="/cv" className="btn-delicate w-fit">
            View CV
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[rgb(var(--faint))]">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex items-center gap-6 text-[rgb(var(--faint))]">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-[rgb(var(--accent-hover))] transition-colors"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[rgb(var(--accent-hover))] transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="hover:text-[rgb(var(--accent-hover))] transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
