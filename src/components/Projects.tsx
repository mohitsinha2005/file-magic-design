import { ArrowRight, ArrowUpRight, Brain, Cloud, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import mohitcloudPreview from "@/assets/mohitcloud-preview.png";
import mohitmedaiPreview from "@/assets/mohitmedai-preview.jpg";
import neuroroutePreview from "@/assets/projects/neuroroute-preview.png.asset.json";

const projects = [
  {
    title: "NeuroRoute",
    domain: "neuroroute07.netlify.app",
    description:
      "An adaptive AI inference platform that routes requests across models, retrieval, and tools with confidence checks.",
    url: "https://neuroroute07.netlify.app",
    image: neuroroutePreview.url,
    imageAlt: "NeuroRoute adaptive AI inference platform preview",
    imageFit: "object-contain",
    icon: Brain,
    tags: ["Adaptive AI", "Model Routing", "Inference"],
  },
  {
    title: "MohitMedAI",
    domain: "mohitmedai11.netlify.app",
    description:
      "An AI-powered medical assistant exploring accessible healthcare insights and machine-learning applications.",
    url: "https://mohitmedai11.netlify.app",
    image: mohitmedaiPreview,
    imageAlt: "MohitMedAI healthcare assistant preview",
    imageFit: "object-cover",
    icon: HeartPulse,
    tags: ["Applied AI", "Healthcare", "Machine Learning"],
  },
  {
    title: "MohitCloud",
    domain: "mohitcloud.in",
    description:
      "A cloud platform focused on practical web solutions, modern interfaces, and reliable full-stack delivery.",
    url: "https://mohitcloud.in",
    image: mohitcloudPreview,
    imageAlt: "MohitCloud platform preview",
    imageFit: "object-cover",
    icon: Cloud,
    tags: ["Cloud", "Full Stack", "Web Development"],
  },
];

const Projects = () => (
  <section id="projects" className="section">
    <div className="section-container">
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Selected work</p>
            <h2 className="section-title mb-3">Projects</h2>
            <p className="section-subtitle mb-0 max-w-2xl text-base sm:text-lg">
              Practical work across applied AI, healthcare, and cloud software.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-muted-foreground transition-colors hover:text-primary sm:self-auto"
          >
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.08} direction="up">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} project (opens in a new tab)`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="aspect-[16/9] overflow-hidden border-b border-border bg-secondary/40">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full ${project.imageFit} transition-transform duration-500 group-hover:scale-[1.025]`}
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                      <project.icon size={19} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="truncate text-xs text-muted-foreground">{project.domain}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                </div>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;