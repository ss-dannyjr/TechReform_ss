import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, UserCheck } from 'lucide-react';
import { CircuitPattern, SouthSudanOutline } from '../components/BrandMark';
import { FOUNDER_MESSAGE_PARAGRAPHS } from '../data/seedContent';
import { usePageMeta } from '../hooks/usePageMeta';

const CORE_VALUES = [
  {
    name: 'Inclusion',
    description: 'Fair access to digital knowledge, tools, and opportunities.',
  },
  {
    name: 'Empowerment',
    description: 'Strengthening people’s ability to make informed decisions and take ownership.',
  },
  {
    name: 'Innovation',
    description: 'Encouraging curiosity, creativity, and practical problem-solving.',
  },
  {
    name: 'Integrity',
    description: 'Acting honestly, transparently, and accountably.',
  },
  {
    name: 'Collaboration',
    description: 'Working with schools, communities, and partners toward shared goals.',
  },
  {
    name: 'Sustainability',
    description: 'Prioritising solutions that can be maintained and developed locally.',
  },
];

const GROWTH_PHASES = [
  {
    phase: '01. Establish',
    detail: 'Complete registration, safeguarding setup, and initial school partnerships in Juba.',
  },
  {
    phase: '02. Pilot in Juba',
    detail: 'Launch selected school technology clubs, support mentors, and document progress.',
  },
  {
    phase: '03. Learn & Connect',
    detail: 'Strengthen club routines and host inter-school exhibitions when ready.',
  },
  {
    phase: '04. Expand & Sustain',
    detail: 'Train local facilitators and expand carefully across South Sudan.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about TechReform South Sudan, our mission, vision, core values, roadmap, and Founder Mading Daniel.',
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
            About Us
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-balance max-w-2xl">
            Inclusive Digital Transformation for South Sudan
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-xl leading-relaxed">
            Currently in establishment in Juba · Not yet legally registered.
          </p>
        </div>
      </section>

      {/* Who We Are & Scope */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#174A8B]">
              Who We Are
            </h2>
            <p className="text-slate-600 leading-relaxed">
              TechReform South Sudan is an organisation in establishment, being developed to advance inclusive digital transformation through practical technology education, innovation, digital skills, and accessible technology solutions.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We believe South Sudanese people should be equipped not only to use technology, but also to understand it, build it, manage it, and shape how it serves their communities.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F7F9FC] rounded-xl p-6 border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F28C28]">
                  Geographical Scope
                </p>
                <h3 className="font-display font-bold text-lg text-[#174A8B] mt-0.5">
                  Juba Base, Nationwide Vision
                </h3>
              </div>
              <SouthSudanOutline className="w-12 h-10 shrink-0" />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
              <span>
                Starting in Juba with focused school and youth pilots before expanding across South Sudan through local partnerships.
              </span>
            </p>
            <p className="text-xs text-slate-500 pt-3 border-t border-slate-200">
              Note: Proposed programmes and plans are presented transparently and are distinct from verified completed delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="py-14 lg:py-16 bg-[#F7F9FC] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-7 border border-slate-200/80">
              <h2 className="font-display font-bold text-lg text-[#174A8B]">Our Vision</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                A digitally empowered South Sudan where people and institutions can independently create, manage and sustain technology that improves lives and supports sustainable development.
              </p>
            </div>
            <div className="bg-white rounded-xl p-7 border border-slate-200/80">
              <h2 className="font-display font-bold text-lg text-[#174A8B]">Our Mission</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                To advance inclusive digital transformation in South Sudan through technology education, innovation, digital skills development, institutional capacity building and practical technology solutions.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#174A8B] mb-6">
              Core Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.name}
                  className="bg-white rounded-xl p-5 border border-slate-200/80"
                >
                  <h3 className="font-display font-semibold text-base text-[#174A8B]">
                    {val.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Executive Director */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F28C28]">
            Leadership
          </p>
          <h2 className="mt-1.5 font-display font-bold text-2xl text-[#174A8B] mb-8">
            Founder and Executive Director
          </h2>

          <div className="bg-[#F7F9FC] rounded-2xl border border-slate-200/80 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="aspect-3/4 rounded-xl bg-gradient-to-br from-[#0D2F60] to-[#174A8B] text-white flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/25 flex items-center justify-center mb-3">
                  <span className="font-display font-bold text-xl text-[#F28C28]">
                    MD
                  </span>
                </div>
                <p className="font-display font-semibold text-base">Mading Daniel</p>
                <p className="text-xs text-blue-100 mt-1">
                  Founder &amp; Executive Director
                </p>
                <div className="mt-5 pt-3 border-t border-white/15 flex items-center gap-1.5 text-xs text-blue-200/80">
                  <UserCheck className="w-3.5 h-3.5 text-[#F28C28]" />
                  <span>Portrait Placeholder</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-prose">
                {FOUNDER_MESSAGE_PARAGRAPHS.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-[#174A8B]">
                    Mading Daniel
                  </p>
                  <p className="text-xs text-slate-500">
                    Founder and Executive Director · TechReform South Sudan
                  </p>
                </div>
                <Link
                  to="/get-involved?tab=partner"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F28C28] hover:text-[#DC7816]"
                >
                  <span>Partner with us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple 4-Phase Roadmap */}
      <section className="py-14 bg-[#F7F9FC] border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-xl text-[#174A8B] mb-6">
            Our Phased Approach
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GROWTH_PHASES.map((item) => (
              <div
                key={item.phase}
                className="bg-white rounded-xl p-5 border border-slate-200/80"
              >
                <p className="font-display font-bold text-sm text-[#F28C28]">
                  {item.phase}
                </p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
