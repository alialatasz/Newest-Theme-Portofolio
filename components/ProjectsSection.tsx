import { caseStudies, content, Lang, ProjectFilter, ProjectId } from "@/data/portfolio";
import { BrutalCard } from "./BrutalPrimitives";
import { ProjectBlueprintPreview } from "./ProjectBlueprintPreview";

interface ProjectsSectionProps {
  lang: Lang;
  filter: ProjectFilter;
  onFilterChange: (next: ProjectFilter) => void;
  onSelectProject: (id: ProjectId) => void;
}

export function ProjectsSection({ lang, filter, onFilterChange, onSelectProject }: ProjectsSectionProps) {
  const t = content[lang].projects;
  const studyMap = caseStudies[lang];
  const visibleProjects = filter === "all" ? t.cards : t.cards.filter((card) => card.id === filter);

  return (
    <section id="projects" className="pb-24 sm:pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="font-mono text-xs font-bold px-2.5 py-1 border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm uppercase">
            {t.tag}
          </span>
          <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight mt-3">{t.title}</h2>
        </div>
        <p className="font-mono text-xs sm:text-sm font-bold opacity-85 max-w-sm">{t.desc}</p>
      </div>

      {/* Discipline Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-8 font-mono text-xs font-bold">
        {t.filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onFilterChange(f.id)}
              className={`border-2 border-neo-border px-3.5 py-1.5 uppercase cursor-pointer transition-all ${
                active ? "bg-neo-pop text-neo-black shadow-brutal-sm" : "bg-neo-card hover:bg-neo-pop/30"
              }`}
            >
              [ {f.label} ]
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {visibleProjects.map((project) => {
          const study = studyMap[project.id];
          return (
            <BrutalCard
              key={project.id}
              elevation="lg"
              className="flex flex-col justify-between hover:translate-x-[-3px] hover:translate-y-[-3px] transition-transform"
            >
              <div
                className="text-black border-b-3 border-neo-border p-5 flex items-center justify-between gap-2"
                style={{ backgroundColor: project.headerBg }}
              >
                <span className="font-mono text-xs font-black bg-white px-2 py-0.5 border border-black shadow-[2px_2px_0px_0px_#000]">
                  {project.num}
                </span>
                <span className="font-mono text-[10px] font-black bg-black text-white px-2 py-0.5 uppercase">
                  {project.status}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-5">
                    <ProjectBlueprintPreview id={project.id} compact screenshots={study.screenshots} />
                  </div>

                  <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <div
                    className="inline-block text-black border border-black font-mono text-[10px] font-bold px-2 py-0.5 uppercase mb-2"
                    style={{ backgroundColor: project.subBg }}
                  >
                    {project.sub}
                  </div>
                  <div className="font-mono text-[11px] font-bold opacity-75 mb-3">{project.role}</div>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90 mb-6">{project.desc}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-neo-border mb-6 font-mono text-[10px] font-bold">
                    {project.stack.map((tech) => (
                      <span key={tech} className="border border-neo-border bg-neo-bg px-2 py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="btn-brutal w-full border-2 border-neo-border bg-neo-border text-neo-bg p-3 font-display font-black text-xs uppercase flex items-center justify-between cursor-pointer"
                  >
                    <span>{project.btn}</span>
                  </button>
                </div>
              </div>
            </BrutalCard>
          );
        })}
      </div>
    </section>
  );
}
