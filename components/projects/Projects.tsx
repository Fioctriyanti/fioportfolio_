import { OfferCarousel, type Offer } from "@/components/ui/offer-carousel";
import { PROJECTS as existingProjects } from "@/lib/projects";

interface PortfolioProject {
  slug: string;
  title: string;
  summary: string;
  image: string;
  github?: string;
  liveDemo?: string;
  category: string;
  period: string;
  description: string;
}

const PROJECTS: PortfolioProject[] = [
  {
    slug: "spectra",
    image: "/images/projects/spectra-hero.jpeg",
    summary: "Identifying flood-vulnerable areas across the Mahakam River Basin.",
    liveDemo: "https://spectra.dulcloud.my.id/",
    title: "SPECTRA: Flood Vulnerability Mapping",
    category: "Research Project",
    period: "2026–Present",
    description:
      "Developed a spatial ensemble learning framework that integrates geospatial datasets from multiple sources. Used spatial modeling to assess flood vulnerability and identify priority areas for disaster mitigation.",
  },
  {
    slug: "jalanova-ai",
    image: "/images/projects/jalanova-ai-hero.jpeg",
    summary: "Detecting and prioritizing road damage with computer vision and spatial analysis.",
    liveDemo: "https://jalanova.vercel.app/",
    title: "Jalanova AI: AI-Powered Road Damage Detection",
    category: "Innovation Project",
    period: "2026–Present",
    description:
      "Designed a road damage assessment system that combines computer vision, geospatial analysis, and severity classification. Used the Analytical Hierarchy Process (AHP) to prioritize maintenance, damage reporting, and resource allocation.",
  },
  {
    slug: "vascomm-okr",
    image: "/images/projects/dashboardOKR-hero.jpeg",
    summary: "Tracking objectives and key results across company divisions.",
    title: "OKR Performance Monitoring Dashboard – VASCOMM",
    category: "Professional Project",
    period: "2026–Present",
    description:
      "Developed a centralized dashboard with Next.js, TypeScript, and Supabase to monitor objectives, key results, and performance across company divisions. Designed a hierarchical reporting structure with automated progress tracking and status classification.",
  },
  {
    slug: "disaster-vulnerability",
    image: "/images/projects/indoearth-hero.jpeg",
    summary: "Predicting disaster vulnerability across Indonesian provinces.",
    liveDemo: "https://vulnerability-disaster-mapping-indo.vercel.app/",
    github: existingProjects.find((project) => project.id === "ml")?.githubUrl,
    title: "Indonesia Disaster Vulnerability Mapping",
    category: "Group Project",
    period: "2025–2026",
    description:
      "Developed a spatial ensemble machine learning approach to predict disaster risk across Indonesian provinces. Integrated spatial data from multiple sources to generate province-level vulnerability insights.",
  },
  {
    slug: "stuntgraph",
    image: "/images/projects/stuntgraph-hero.jpeg",
    summary: "Uncovering spatial and temporal patterns in stunting across Indonesia.",
    liveDemo: "https://stunting-datamining-project.streamlit.app/",
    github: existingProjects.find((project) => project.id === "dm")?.githubUrl,
    title: "StuntGraph",
    category: "Group Project",
    period: "2025–2026",
    description:
      "Analyzed socioeconomic factors associated with stunting using principal component analysis (PCA), multiple linear regression, and spatial networks. Applied community detection to identify spatial and temporal patterns across Indonesian provinces.",
  },
  {
    slug: "kalerose-admin",
    title: "Dashboard Admin Kalerose",
    summary: "Analyzing sales transactions and defining KPIs for the admin dashboard.",
    image: "/images/projects/dashboardadminkalerose-hero.jpeg",
    category: "Asah Capstone Project",
    period: "2025–2026",
    liveDemo: "https://florist-analytics-dashboard.netlify.app/",
    github: "https://github.com/Fioctriyanti/florist-analytics-portfolio",
    description: "Cleaned and processed sales transaction data to improve data quality and reliability. Conducted exploratory data analysis and defined key sales performance indicators to support development of the admin dashboard.",
  },
  {
    slug: "mbg-sentiment",
    summary: "Analyzing public sentiment on the MBG programme from 7,000+ posts.",
    github: existingProjects.find((project) => project.id === "p1")?.githubUrl,
    title: "MBG Sentiment Analysis",
    category: "Group Project",
    period: "2025–2026",
    image: "/images/projects/mbg-hero.jpeg",
    description:
      "Analyzed more than 7,000 social media posts to understand public sentiment and discussion around the MBG programme. Used IndoBERT for sentiment classification and Latent Dirichlet Allocation (LDA) for topic modeling.",
  },
];

const projectOffers: Offer[] = PROJECTS.map(({ slug, title, summary, image, category, period }) => ({
  id: slug,
  imageSrc: image,
  imageAlt: "",
  tag: category,
  title,
  description: summary,
  brandName: period,
  href: `#project-${slug}`,
}));

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-[#fff8f0] px-5 pt-6 pb-7 text-[#4b2e2b] md:px-10 md:pt-8 md:pb-9">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-8 max-w-xl text-center md:mb-12">
          <h2 id="projects-heading" className="text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-tight max-[767px]:text-[clamp(1.65rem,8vw,2.35rem)]">
            My Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6d554a]">
            A selection of projects from my university coursework, competitions, research, and professional experience.
          </p>
        </header>

        <OfferCarousel offers={projectOffers} role="region" aria-label="Project carousel" />

        <div className="mx-auto mt-10 max-w-4xl divide-y divide-white border-y border-white">
          {PROJECTS.map(({ slug, title, category, period, description, github, liveDemo }) => (
            // A direct link to the content can make the browser open this before React hydrates.
            <details key={slug} className="group" suppressHydrationWarning>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                {title}
                <span aria-hidden="true" className="text-xl font-normal group-open:rotate-45">+</span>
              </summary>
              <div id={`project-${slug}`} className="min-h-40 scroll-mt-24 pb-8">
                <p className="text-sm font-medium text-[#6d554a]">{category} · {period}</p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed">{description}</p>
                {(github || liveDemo) && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {github && <a href={github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white px-4 py-2 text-sm font-semibold hover:bg-[#4b2e2b]/10">GitHub</a>}
                    {liveDemo && <a href={liveDemo} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#4b2e2b] px-4 py-2 text-sm font-semibold text-[#fff8f0] hover:bg-[#6d483b]">Live demo</a>}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
