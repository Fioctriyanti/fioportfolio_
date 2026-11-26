import { useState } from "react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { ShaderBackground } from "@/components/ui/daa";

const education = [
  {
    period: "2024 – Present",
    institution: "Universitas Negeri Surabaya (UNESA)",
    program: "Data Science · International Track",
    detail: "Undergraduate studies",
  },
  {
    period: "2021 – 2024",
    institution: "SMA Sugar Group Companies",
    program: "Mathematics and Natural Sciences (MIPA)",
    detail: "Senior High School",
  },
];

const experience = [
  {
    period: "2025 – 2026",
    organization: "PT. Vascomm Solusi Teknologi",
    role: "Junior Business Consultant",
    detail: "Business consulting experience at Vascomm Solusi Teknologi.",
    icon: BriefcaseBusiness,
  },
  {
    period: "2025 – 2026",
    organization: "ASAH Program · Dicoding",
    role: "Data Science Specialist",
    detail: "Data science specialist in the ASAH program led by Dicoding.",
    icon: BriefcaseBusiness,
  },
  {
    period: "2025 – 2026",
    organization: "PT. VINIX SEVEN AURUM",
    role: "Python Machine Learning & AI Engineer",
    detail: "Working with Python, machine learning, and AI engineering.",
    icon: BriefcaseBusiness,
  },
];

function TimelineColumn({
  title,
  items,
  kind,
}: {
  title: string;
  items: typeof education | typeof experience;
  kind: "education" | "experience";
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const HeadingIcon = kind === "education" ? GraduationCap : BriefcaseBusiness;

  return (
    <div>
      <h2 className="mb-7 flex items-center gap-3 text-2xl font-semibold text-[#4B2E2B] sm:text-3xl">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: "#F1DFD0", color: "#8C5A3C" }}>
          <HeadingIcon size={22} aria-hidden="true" />
        </span>
        {title}
      </h2>
      <ol className="relative space-y-4 border-l-2 pl-6 sm:pl-8" style={{ borderColor: "#D8B59B" }}>
        {items.map((item, index) => {
          const isEducation = "institution" in item;
          const Icon = isEducation ? GraduationCap : item.icon;

          return (
            <li key={`${title}-${item.period}-${index}`} className="relative">
              <span className="absolute -left-[2.05rem] top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold sm:-left-[2.55rem]" style={{ backgroundColor: "#FFF8F0", borderColor: "#C08552", color: "#4B2E2B" }} aria-hidden="true">
                {index + 1}
              </span>
              <article
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHoveredIndex(index);
                }}
                onPointerLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setHoveredIndex(null);
                  }
                }}
                className="rounded-2xl border p-5 shadow-[0_12px_32px_rgba(75,46,43,0.16)] transition-opacity duration-300 sm:p-6 motion-reduce:transition-none"
                style={{ opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.5, backgroundColor: "#4B2E2B", borderColor: "#C08552" }}
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "#8C5A3C", color: "#FFF8F0" }}>
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold leading-snug text-[#FFF8F0] sm:text-xl">
                      {isEducation ? item.institution : item.organization}
                    </h3>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: "#8C5A3C", color: "#FFF8F0" }}>
                    {item.period}
                  </span>
                </div>
                <p className="text-base font-semibold text-[#E8C9AD] sm:text-lg">
                  {isEducation ? item.program : item.role}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#FFF8F0]/85">
                  {item.detail}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden" style={{ backgroundColor: "#FFF8F0" }}>
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <ShaderBackground className="h-full w-full opacity-25" />
      </div>
      <div className="relative z-10 px-6 py-20 sm:px-10 md:py-28">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#8C5A3C]">About Me</p>
            <h1 className="text-4xl font-semibold tracking-tight text-[#4B2E2B] sm:text-5xl">My Education &amp; Experience</h1>
            <p className="mt-4 text-base leading-relaxed text-[#6D554A] sm:text-lg">A little about the learning and experiences that shaped my path in data science.</p>
          </div>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
            <TimelineColumn title="Education" items={education} kind="education" />
            <TimelineColumn title="Experience" items={experience} kind="experience" />
          </div>
        </div>
      </div>
    </section>
  );
}
