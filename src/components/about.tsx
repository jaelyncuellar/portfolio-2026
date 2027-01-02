import Image from "next/image";
import ChapterHead from "./chapter-head";
import { profile } from "@/data/profile";
import { education } from "@/data/education";

const facts: { label: string; value: string; href?: string }[] = [
  { label: "Interests", value: "Creating technical solutions for businesses, AI, emerging technology, robotics, exercise, lifting, nutrition." },
  { label: "Approach", value: "Curiosity and ask questions, break things during experimentation, & continuous improvement ie working at the speed of light." },
  { label: "Currently", value: "Building digital solutions for small businesses." },
  {
    label: "Education",
    value: `Duke University - B.S. Computer Science (AI & ML), Minor in Neuroscience, ${education.period}. ${education.honors.join(". ")} `,
  },
];

// Interests
// Software architecture, AI & emerging technology


// Approach
// Curiosity, experimentation & continuous improvement


// Currently
// Building digital solutions for small businesses


// Recognition
// QuestBridge Scholar · Hispanic Scholar

export default function About() {
  return (
    <section id="about" className="section tint-fuchsia">
      <div className="container">
        <ChapterHead
          index="01"
          label="About"
          className="mb-10 max-w-2xl"
          title={
            <>
              An engineer by training, <br></br>
              <span className="font-serif-d italic font-medium text-[rgb(var(--accent-hover))]">
                a curious mind by nature.
              </span>
            </>
          }
        />

        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="flex gap-6 items-start">
              <div className="hidden sm:flex flex-col items-center gap-3 shrink-0">
                <Image
                  src="/images/jaelyn-portrait-warm.JPG"
                  alt="Portrait of Jaelyn Cuellar"
                  width={360}
                  height={360}
                  className="w-66 h-66 rounded-full object-cover"
                />
                {/* <p className="mono-label whitespace-nowrap">
                  <span className="text-[rgb(var(--accent))]">✦</span>{" "}
                  engineering the extraordinary
                </p> */}
              </div>
              <p className="text-lg leading-relaxed">{profile.summary}</p>
            </div>
            {/* <p className="mt-5 text-[rgb(var(--muted))] leading-relaxed">
              I care about the parts users never see as much as the parts they
              do - schema design, API contracts, auth flows, caching - and the
              interfaces that sit on top of them. The same instinct now runs
              through my perception work: detectors, trackers, and filters are
              only useful if a robot can trust them frame after frame.
            </p> */}
            {/* <p className="mt-6 text-sm text-[rgb(var(--muted))]">
              {education.honors.join(" · ")}
            </p> */}
          </div>

          <div className="md:col-span-5">
            <div className="panel-soft px-6 py-2 md:px-7">
              <dl>
                {facts.map((f, i) => (
                  <div
                    key={f.label}
                    className={`grid grid-cols-[110px_1fr] gap-4 py-3.5 ${
                      i < facts.length - 1 ? "border-b hairline" : ""
                    }`}
                  >
                    <dt className="text-sm text-[rgb(var(--faint))]">{f.label}</dt>
                    <dd className="text-[0.95rem] font-medium">
                      {f.href ? (
                        <a href={f.href} className="u-link break-all">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
