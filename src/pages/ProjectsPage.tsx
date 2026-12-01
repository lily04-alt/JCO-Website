import { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IMAGES } from '../data/images';
import { PROJECT_CASE_STUDIES } from '../data/jcoContent';
import type { PageSlug, ProjectCaseStudy } from '../types/jco';

interface ProjectsPageProps {
  onNavigate: (page: PageSlug) => void;
}

const CATEGORIES = ['All', 'Procurement', 'Maintenance', 'Fabrication', 'Inspection & Coating'] as const;

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const visibleProjects = useMemo(
    () =>
      filter === 'All'
        ? PROJECT_CASE_STUDIES
        : PROJECT_CASE_STUDIES.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <div>
      <PageHero
        image={IMAGES.storageTankFarm}
        kicker="Projects & Case Studies"
        title="Structured field execution and procurement case studies."
        subtitle="Representative project highlights illustrating tank recalibration, offshore frame fabrication, nitrogen purging, and industrial supply packaging."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Projects' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#9AA5B1]/20 pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-[#F26B1D] text-[#0A0F1A]'
                        : 'border border-[#9AA5B1]/25 bg-[#141B26] text-[#9AA5B1] hover:border-[#9AA5B1]/50 hover:text-[#E8ECF0]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#9AA5B1] tabular-nums">
              {visibleProjects.length} Case Highlights
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project) => {
              const photo = IMAGES[project.imageId] ?? IMAGES.storageTankFarm;
              return (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0A0F1A]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/90 via-[#0A0F1A]/20 to-transparent" />
                    <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F5B700]">
                        {project.code} · {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#E8ECF0]/90">
                        {project.locationPlaceholder}
                      </span>
                    </div>
                  </div>
                  <p className="border-b border-[#9AA5B1]/15 bg-[#0A0F1A]/75 px-6 py-1.5 font-mono text-[11px] text-[#9AA5B1]">
                    {photo.caption}
                  </p>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#9AA5B1]">
                        {project.scopeSummary}
                      </p>
                      <p className="mt-4 font-mono text-xs font-semibold text-[#4FC3F7]">
                        {project.outcomePlaceholder}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#9AA5B1]/15 pt-4">
                      <span className="text-xs text-[#9AA5B1]">{project.sector}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:text-[#F5B700]"
                      >
                        Inspect Scope
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1A]/80 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-7 text-[#E8ECF0] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                  {selectedProject.code} · {selectedProject.category}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-3xl font-bold uppercase text-[#E8ECF0]"
                >
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#9AA5B1]/25 text-[#E8ECF0] hover:bg-[#1F3A5F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9AA5B1]">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4FC3F7]">
                  Scope Summary
                </p>
                <p className="mt-1 text-[#E8ECF0]">{selectedProject.scopeSummary}</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4FC3F7]">
                  Challenge
                </p>
                <p className="mt-1">{selectedProject.challenge}</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4FC3F7]">
                  Execution
                </p>
                <p className="mt-1">{selectedProject.execution}</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F26B1D]">
                  Outcome Record
                </p>
                <p className="mt-1 font-mono text-xs text-[#E8ECF0]">
                  {selectedProject.outcomePlaceholder}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#9AA5B1]/20 pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] rounded-md border border-[#9AA5B1]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  onNavigate('rfq');
                }}
                className="btn-flare-primary inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2 text-xs uppercase tracking-wider"
              >
                Request Similar Scope
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
