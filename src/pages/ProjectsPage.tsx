import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderOpen, MapPin, ShieldCheck } from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ProjectCategory } from '../types/cms';

type FilterTab = 'all' | ProjectCategory;

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ongoing: 'Ongoing',
  upcoming: 'Proposed / Upcoming',
  completed: 'Completed',
};

export function ProjectsPage() {
  const { projects, loadingContent } = useAppContext();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  usePageMeta(
    'Projects',
    'Browse TechReform South Sudan’s ongoing work, proposed initiatives, and completed projects.',
  );

  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [projects, activeTab]);

  const counts = useMemo(() => {
    return {
      all: projects.length,
      ongoing: projects.filter((p) => p.category === 'ongoing').length,
      upcoming: projects.filter((p) => p.category === 'upcoming').length,
      completed: projects.filter((p) => p.category === 'completed').length,
    };
  }, [projects]);

  return (
    <div>
      {/* Header */}
      <section className="relative bg-[#0D2F60] text-white py-14 lg:py-16 overflow-hidden">
        <div className="pointer-events-none absolute right-8 bottom-4 w-64 opacity-30 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F28C28]">
              Projects
            </p>
            <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-balance max-w-2xl">
              Initiatives &amp; Proposed Pipeline
            </h1>
            <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-xl leading-relaxed">
              Planned initiatives are clearly distinguished from verified completed delivery.
            </p>
          </div>

          <Link
            to="/admin?tab=projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-white/10 border border-white/25 rounded-lg hover:bg-white/20 transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <ShieldCheck className="w-4 h-4 text-[#F28C28]" />
            <span>Manage Projects</span>
          </Link>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F7F9FC] border-b border-slate-200 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'ongoing', label: `Ongoing (${counts.ongoing})` },
                { id: 'upcoming', label: `Upcoming (${counts.upcoming})` },
                { id: 'completed', label: `Completed (${counts.completed})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums ${
                  activeTab === tab.id
                    ? 'bg-white text-[#174A8B] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {loadingContent && projects.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Loading projects...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="bg-[#F7F9FC] border border-slate-200 rounded-2xl p-10 text-center max-w-lg mx-auto">
              <FolderOpen className="w-8 h-8 text-[#174A8B] mx-auto mb-3" />
              <h2 className="font-display font-semibold text-lg text-[#174A8B]">
                {activeTab === 'completed'
                  ? 'No Completed Projects Yet'
                  : 'No Projects in This Category'}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Completed projects will appear here once field delivery and verification conclude.
              </p>
              {activeTab !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#174A8B] rounded-lg"
                >
                  Show All
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200/90 flex flex-col"
                >
                  <div className="aspect-16/9 w-full bg-slate-100 overflow-hidden">
                    <ResilientImage
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={proj.title}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#F28C28]">
                        {CATEGORY_LABELS[proj.category]}
                      </span>
                      {' · '}
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {proj.location}
                      </span>
                    </p>

                    <h2 className="mt-2 font-display font-bold text-lg text-[#174A8B]">
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="hover:text-[#F28C28] transition-colors"
                      >
                        {proj.title}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {proj.overview}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500 truncate">{proj.timeline}</span>
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#174A8B] hover:text-[#F28C28] whitespace-nowrap shrink-0"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
