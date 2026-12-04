import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Users,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';

const CATEGORY_TITLES = {
  ongoing: 'Ongoing Project',
  upcoming: 'Upcoming Initiative',
  completed: 'Completed Project',
} as const;

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useAppContext();

  const project = projects.find((p) => p.slug === slug || p.id === slug);

  usePageMeta(
    project ? project.title : 'Project Not Found',
    project ? project.overview : 'Project details from TechReform South Sudan.',
  );

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display font-bold text-2xl text-[#174A8B]">
          Project Not Found
        </h1>
        <p className="mt-3 text-slate-600 text-sm">
          The requested project record could not be located. Browse our active project portfolio below.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#174A8B] rounded-lg hover:bg-[#0D2F60]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Top Breadcrumb & Title */}
      <section className="bg-[#0D2F60] text-white py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-200 hover:text-[#F28C28] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects Portfolio</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-blue-200">
            <span className="font-semibold text-[#F28C28] uppercase tracking-wider">
              {CATEGORY_TITLES[project.category]}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.focusArea}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {project.timeline}
            </span>
          </div>

          <h1 className="mt-3 font-display font-bold text-2xl sm:text-4xl text-balance">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/9 bg-slate-100">
            <ResilientImage
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
              fallbackTitle={project.title}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display font-bold text-xl text-[#174A8B]">
                  Project Overview
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl text-[#174A8B]">
                  Problem Statement
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-slate-200">
                <div>
                  <h3 className="font-display font-semibold text-base text-[#174A8B] mb-3">
                    Objectives
                  </h3>
                  <ul className="space-y-2.5">
                    {project.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-base text-[#174A8B] mb-3">
                    Planned &amp; Ongoing Activities
                  </h3>
                  <ul className="space-y-2.5">
                    {project.activities.map((act) => (
                      <li
                        key={act}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#174A8B] shrink-0 mt-2" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Outcomes & Impact (only displayed when verified) */}
              <div className="bg-[#F7F9FC] rounded-xl p-6 border border-slate-200">
                <h2 className="font-display font-bold text-lg text-[#174A8B]">
                  Outcomes &amp; Impact
                </h2>
                {project.isVerifiedOutcome && project.outcomes ? (
                  <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                    {project.outcomes}
                  </p>
                ) : (
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    <strong>Outcome verification pending:</strong> Verified outcomes and impact metrics for this initiative will be published only after field implementation and review are completed.
                  </p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#F7F9FC] rounded-xl p-6 border border-slate-200 space-y-4">
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#174A8B]">
                  Project Summary
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Status</dt>
                    <dd className="font-semibold text-[#F28C28] mt-0.5">
                      {CATEGORY_TITLES[project.category]}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="font-medium text-slate-800 mt-0.5">
                      {project.location}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <dt className="text-xs text-slate-500">Timeline</dt>
                    <dd className="font-medium text-slate-800 mt-0.5">
                      {project.timeline}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <dt className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#174A8B]" />
                      <span>Target Beneficiaries</span>
                    </dt>
                    <dd className="text-slate-700 mt-1 leading-relaxed">
                      {project.targetBeneficiaries}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-[#174A8B] text-white rounded-xl p-6 space-y-4">
                <h3 className="font-display font-semibold text-lg">
                  Collaborate on This Project
                </h3>
                <p className="text-sm text-blue-100 leading-relaxed">
                  Interested in supporting equipment, mentorship, or school partnerships for this initiative?
                </p>
                <Link
                  to={`/get-involved?tab=partner&interest=${encodeURIComponent(project.title)}`}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] transition-colors"
                >
                  <span>Partner or Support</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
