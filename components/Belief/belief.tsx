"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// =========================================================
// Official application and technology marks used for the skills ticker.
// =========================================================
const ROW_1_TOOLS = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "R Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rstudio/rstudio-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg" },
  { name: "pgAdmin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pgadmin/pgadmin-original.svg" },
  { name: "DBeaver", icon: "https://api.iconify.design/devicon/dbeaver.svg" },
  { name: "JupyterLab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Airflow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apacheairflow/apacheairflow-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "MS Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
];

const ROW_2_TOOLS = [
  { name: "MS Excel", icon: "https://api.iconify.design/logos/microsoft-excel.svg" },
  { name: "Google Sheets", icon: "https://api.iconify.design/logos/google-sheets.svg" },
  { name: "MS Word", icon: "https://api.iconify.design/logos/microsoft-word.svg" },
  { name: "Google Docs", icon: "https://api.iconify.design/logos/google-docs.svg" },
  { name: "MS Office", icon: "https://api.iconify.design/logos/microsoft-office.svg" },
  { name: "Google Drive", icon: "https://api.iconify.design/logos/google-drive.svg" },
  { name: "MS Fabric", icon: "https://api.iconify.design/logos/microsoft-fabric.svg" },
  { name: "Atoti", icon: "https://api.iconify.design/logos/atoti.svg" },
  { name: "RPubs", icon: "https://api.iconify.design/logos/rstudio.svg" },
  { name: "Canva", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Notion", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg" },
  { name: "Emailing", icon: "https://api.iconify.design/logos/google-gmail.svg" },
];

// Komponen Pembungkus Baris Badge yang Mengalir Otomatis
function MarqueeRow({
  items,
  direction = "left",
}: {
  items: typeof ROW_1_TOOLS;
  direction?: "left" | "right";
}) {
  const duplicateItems = [...items, ...items, ...items];
  const isLeft = direction === "left";

  return (
    // Container py-5 memberikan ruang aman agar card dan shadow tidak terpotong saat hover naik
    <div className="flex w-full overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
      <motion.div
        className="flex gap-4 pr-4 whitespace-nowrap py-1"
        animate={{ x: isLeft ? [0, -1000] : [-1000, 0] }}
        transition={{
          ease: "linear",
          duration: 35,
          repeat: Infinity,
        }}
      >
        {duplicateItems.map((tool, idx) => (
          <motion.div
            key={`${tool.name}-${idx}`}
            whileHover={{ y: -6, scale: 1.03 }}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl cursor-pointer transition-transform duration-200 hover:scale-[1.03] select-none"
          >
            <ToolLogo name={tool.name} src={tool.icon} />
            <span className="text-sm font-semibold tracking-wide text-[#4B2E2B] font-[family-name:var(--font-poppins-style)]">
              {tool.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function ToolLogo({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden">
      {!failed && (
        <img
          src={src}
          alt={`${name} logo`}
          className="h-full w-full object-contain p-0.5"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function ToolsAndSkills() {
  return (
    <section
      id="tools-skills"
      className="relative block w-full clear-both overflow-hidden bg-[#FFF8F0] pt-28 pb-4 md:pb-6"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* JUDUL UTAMA */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="mb-4 text-center font-[family-name:var(--font-poppins-style)] text-4xl font-bold tracking-tight text-[#4B2E2B] md:text-5xl">
            Tech <span className="text-[#8C5A3C]">Skills</span>.
          </h2>
          <p className="mx-auto max-w-md font-[family-name:var(--font-poppins-style)] text-xs font-medium leading-relaxed text-[#8C5A3C] md:text-sm">
            Tools, languages, and ecosystems that I use to gather, model, and visualize data.
          </p>
        </div>

        {/* CONTAINER UTAMA LIST LOGO RUNNING BANNER */}
        <div className="flex flex-col gap-2 w-full max-w-5xl mx-auto pointer-events-auto">
          {/* Baris 1: Mengalir ke Kiri */}
          <MarqueeRow items={ROW_1_TOOLS} direction="left" />

          {/* Baris 2: Mengalir ke Kanan */}
          <MarqueeRow items={ROW_2_TOOLS} direction="right" />
        </div>
      </div>
    </section>
  );
}
