import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Code2,
  GraduationCap,
  Lightbulb,
  Network,
  Users,
} from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { HERO_IMAGE } from '../data/seedContent';
import { usePageMeta } from '../hooks/usePageMeta';

const FOCUS_AREAS = [
  {
    title: 'Education',
    description: 'Digital literacy, computer skills, coding, and school technology clubs.',
    icon: GraduationCap,
  },
  {
    title: 'Innovation',
    description: 'Introductory IoT, robotics, electronics, and youth innovation challenges.',
    icon: Lightbulb,
  },
  {
    title: 'Development',
    description: 'Websites, software prototypes, and locally relevant digital tools.',
    icon: Code2,
  },
  {
    title: 'Transformation',
    description: 'Institutional digital readiness and practical workflow adoption.',
    icon: Building2,
  },
  {
    title: 'Infrastructure',
    description: 'School technology facilities, basic networking, and maintenance skills.',
    icon: Network,
  },
  {
    title: 'Community',
    description: 'Youth outreach, digital inclusion campaigns, and volunteer mentorship.',
    icon: Users,
  },
];

export function HomePage() {
  const { programmes } = useAppContext();

  usePageMeta(
    'Inclusive Digital Transformation',
    'TechReform South Sudan empowers young people and institutions in South Sudan with practical digital skills, innovation, and accessible technology solutions.',
  );

  const featuredProgrammes = programmes.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0D2F60] via-[#133F7D] to-[#174A8B] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 bg-[#F28C28] rotate-45 opacity-90 hidden lg:block"
        />
        <div className="pointer-events-none absolute left-8 bottom-6 w-72 opacity-35 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-display font-medium text-xs uppercase tracking-[0.2em] text-[#F28C28]">
                Inclusive Digital Transformation · Juba, South Sudan
              </p>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] tracking-tight text-balance">
                EMPOWERING PEOPLE.
                <br />
                TRANSFORMING TECHNOLOGY.
                <br />
                <span className="text-[#F28C28]">BUILDING THE FUTURE.</span>
              </h1>

              <p className="text-base text-blue-100/95 leading-relaxed max-w-lg">
                Equipping young people, schools, and institutions in South Sudan with practical digital skills, innovation capacity, and local technology solutions.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/programmes"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] transition-colors"
                >
                  <span>Explore Programmes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/get-involved?tab=partner"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/35 bg-white/5 rounded-lg hover:bg-white/15 transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-[#0A244A] aspect-16/10">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Young South Sudanese innovators collaborating around a laptop and robotics hardware kit"
                  className="w-full h-full object-cover"
                  fallbackTitle="TechReform South Sudan"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Focus Areas */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F28C28]">
              What We Focus On
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#174A8B]">
              Six Core Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="p-6 rounded-xl bg-[#F7F9FC] border border-slate-200/80"
                >
                  <Icon className="w-5 h-5 text-[#F28C28] mb-3.5" />
                  <h3 className="font-display font-semibold text-base text-[#174A8B]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concise About + Mission/Vision */}
      <section className="py-16 bg-[#F7F9FC] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F28C28]">
              Who We Are
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#174A8B] text-balance">
              Technology should create opportunities, not barriers.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Currently in our establishment phase in Juba, TechReform South Sudan works toward a future where South Sudanese people and institutions can independently create, manage, and sustain technology.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174A8B] hover:text-[#F28C28] transition-colors pt-1"
            >
              <span>About us &amp; Founder&rsquo;s message</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-xl p-6 border border-slate-200/80">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#174A8B]">
                Vision
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                A digitally empowered South Sudan where people and institutions independently create, manage, and sustain technology.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200/80">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[#174A8B]">
                Mission
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Advance inclusive digital transformation through practical technology education, innovation, and local capacity building.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programmes */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F28C28]">
                Our Programmes
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#174A8B]">
                Practical Learning Tracks
              </h2>
            </div>
            <Link
              to="/programmes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174A8B] hover:text-[#F28C28] transition-colors whitespace-nowrap"
            >
              <span>All programmes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProgrammes.map((prog) => (
              <Link
                key={prog.id}
                to={`/programmes#${prog.id}`}
                className="group rounded-xl overflow-hidden border border-slate-200/90 bg-white hover:border-[#174A8B]/40 transition-colors flex flex-col"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={prog.imageUrl}
                    alt={prog.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={prog.title}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-semibold text-base text-[#174A8B] group-hover:text-[#F28C28] transition-colors">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {prog.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Get Involved Callout */}
      <section className="py-16 bg-[#174A8B] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance">
              Help Build Digital Opportunity in South Sudan
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Partner with a school, volunteer as a technical mentor, or collaborate on our upcoming Juba pilot initiatives.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/get-involved?tab=volunteer"
              className="px-5 py-3 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] transition-colors"
            >
              Volunteer With Us
            </Link>
            <Link
              to="/get-involved?tab=partner"
              className="px-5 py-3 text-sm font-semibold text-white border border-white/35 rounded-lg hover:bg-white/10 transition-colors"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
