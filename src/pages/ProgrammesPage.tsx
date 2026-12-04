import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProgrammesPage() {
  const { programmes, loadingContent } = useAppContext();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  usePageMeta(
    'Programmes',
    'Explore TechReform South Sudan’s proposed programmes across digital literacy, school technology clubs, robotics & IoT, coding, teacher capacity, and community outreach.',
  );

  return (
    <div>
      {/* Header */}
      <section className="relative bg-[#0D2F60] text-white py-14 lg:py-16 overflow-hidden">
        <div className="pointer-events-none absolute right-8 bottom-4 w-64 opacity-30 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F28C28]">
            Our Programmes
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-balance max-w-2xl">
            Proposed Learning &amp; Innovation Tracks
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-xl leading-relaxed">
            Strategic programme areas in development for Juba and across South Sudan, subject to safeguarding, planning, and partner readiness.
          </p>
        </div>
      </section>

      {/* Programmes List */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {loadingContent && programmes.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Loading programmes...
            </div>
          ) : (
            programmes.map((prog) => {
              const isExpanded = expandedId === prog.id;
              return (
                <article
                  key={prog.id}
                  id={prog.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4 aspect-4/3 lg:aspect-auto bg-slate-100">
                    <ResilientImage
                      src={prog.imageUrl}
                      alt={prog.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={prog.title}
                    />
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#F28C28]">
                        0{prog.order} · {prog.targetBeneficiaries}
                      </p>
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#174A8B]">
                        {prog.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {prog.overview}
                      </p>
                    </div>

                    {isExpanded && (
                      <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                        <div>
                          <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-[#174A8B] mb-2">
                            Objectives
                          </h3>
                          <ul className="space-y-1.5 text-slate-600 text-xs sm:text-sm">
                            {prog.objectives.map((item) => (
                              <li key={item}>&middot; {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-[#174A8B] mb-2">
                            Key Activities
                          </h3>
                          <ul className="space-y-1.5 text-slate-600 text-xs sm:text-sm">
                            {prog.keyActivities.map((item) => (
                              <li key={item}>&middot; {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-[#174A8B] mb-2">
                            Expected Outcomes
                          </h3>
                          <ul className="space-y-1.5 text-slate-600 text-xs sm:text-sm">
                            {prog.expectedOutcomes.map((item) => (
                              <li key={item}>&middot; {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : prog.id)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#174A8B] transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            <span>Hide programme details</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" />
                            <span>View objectives, activities &amp; outcomes</span>
                          </>
                        )}
                      </button>

                      <Link
                        to={`/get-involved?tab=partner&interest=${encodeURIComponent(prog.title)}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] transition-colors"
                      >
                        <span>{prog.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
