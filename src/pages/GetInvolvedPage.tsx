import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitInquiry } from '../lib/cmsService';

const PATHWAYS = [
  {
    title: 'Volunteer With Us',
    subtitle: 'Facilitate workshops, mentor students, or support curriculum design.',
    tab: 'volunteer' as const,
    interest: 'Volunteer Facilitator / Technical Mentor',
  },
  {
    title: 'Partner With a School',
    subtitle: 'Host a School Technology Club with a nominated school liaison.',
    tab: 'partner' as const,
    interest: 'Partner With a School',
  },
  {
    title: 'Sponsor an Innovation Programme',
    subtitle: 'Support robotics kits, microcontrollers, or student exhibitions.',
    tab: 'partner' as const,
    interest: 'Sponsor an Innovation Programme',
  },
  {
    title: 'Support Technology Education',
    subtitle: 'Contribute laptops, equipment, connectivity, or learning materials.',
    tab: 'partner' as const,
    interest: 'Support Technology Education',
  },
  {
    title: 'Institutional Collaboration',
    subtitle: 'Partner on educator capacity building, research, or local pilots.',
    tab: 'partner' as const,
    interest: 'Institutional Collaboration',
  },
];

const VOLUNTEER_AREAS = [
  'Volunteer Facilitator / Technical Mentor',
  'Digital Literacy and ICT Education',
  'School Technology Clubs',
  'Robotics and Internet of Things (IoT)',
  'Coding and Software Development',
];

const PARTNER_AREAS = [
  'Organisational Partnership',
  'Partner With a School',
  'Support Technology Education',
  'Sponsor an Innovation Programme',
  'Institutional Collaboration',
  'Technology Project Collaboration',
];

export function GetInvolvedPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'volunteer' ? 'volunteer' : 'partner';
  const initialInterest = searchParams.get('interest') || '';

  const [activeForm, setActiveForm] = useState<'volunteer' | 'partner'>(initialTab);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [areaOfInterest, setAreaOfInterest] = useState(
    initialInterest || (initialTab === 'volunteer' ? VOLUNTEER_AREAS[0] : PARTNER_AREAS[0]),
  );
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  usePageMeta(
    'Get Involved',
    'Volunteer, partner with a school, or collaborate with TechReform South Sudan.',
  );

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    const interestParam = searchParams.get('interest');
    if (tabParam === 'volunteer' || tabParam === 'partner') {
      setActiveForm(tabParam);
      if (!interestParam) {
        setAreaOfInterest(tabParam === 'volunteer' ? VOLUNTEER_AREAS[0] : PARTNER_AREAS[0]);
      }
    }
    if (interestParam) {
      setAreaOfInterest(interestParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (activeForm === 'partner' && organisation.trim().length < 2) {
      setErrorMsg('Please enter your organisation or school name.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please write a brief message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitInquiry({
        type: activeForm,
        fullName,
        email,
        phone,
        organisation,
        areaOfInterest,
        message,
      });
      setSubmittedRef(refId);
      setFullName('');
      setEmail('');
      setPhone('');
      setOrganisation('');
      setMessage('');
    } catch {
      setErrorMsg('Could not save your submission right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const interestOptions = activeForm === 'volunteer' ? VOLUNTEER_AREAS : PARTNER_AREAS;
  const combinedOptions = interestOptions.includes(areaOfInterest)
    ? interestOptions
    : [areaOfInterest, ...interestOptions];

  return (
    <div>
      {/* Header */}
      <section className="relative bg-[#0D2F60] text-white py-14 lg:py-16 overflow-hidden">
        <div className="pointer-events-none absolute right-8 bottom-4 w-64 opacity-30 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F28C28]">
            Get Involved
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-balance max-w-2xl">
            Partner or Volunteer With TechReform
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-xl leading-relaxed">
            Choose a way to contribute below and submit your details directly to our founding team in Juba.
          </p>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clean Pathway Selector */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#174A8B] mb-4">
              Ways to Participate
            </h2>
            {PATHWAYS.map((path) => {
              const selected =
                activeForm === path.tab && areaOfInterest === path.interest;
              return (
                <button
                  key={path.title}
                  type="button"
                  onClick={() => {
                    setActiveForm(path.tab);
                    setAreaOfInterest(path.interest);
                    setSubmittedRef(null);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    selected
                      ? 'bg-[#F7F9FC] border-[#F28C28]'
                      : 'bg-white border-slate-200 hover:border-[#174A8B]/40'
                  }`}
                >
                  <p className="font-display font-semibold text-sm text-[#174A8B]">
                    {path.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {path.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Application / Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F9FC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="font-display font-bold text-xl text-[#174A8B]">
                {activeForm === 'volunteer'
                  ? 'Volunteer Application'
                  : 'Partnership Enquiry'}
              </h2>
              <div className="inline-flex p-1 bg-slate-200/70 rounded-lg self-start">
                <button
                  type="button"
                  onClick={() => {
                    setActiveForm('volunteer');
                    setAreaOfInterest(VOLUNTEER_AREAS[0]);
                    setSubmittedRef(null);
                    setErrorMsg(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    activeForm === 'volunteer'
                      ? 'bg-white text-[#174A8B] shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Volunteer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveForm('partner');
                    setAreaOfInterest(PARTNER_AREAS[0]);
                    setSubmittedRef(null);
                    setErrorMsg(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    activeForm === 'partner'
                      ? 'bg-white text-[#174A8B] shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Partner
                </button>
              </div>
            </div>

            {submittedRef ? (
              <div className="bg-white border border-emerald-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <h3 className="font-display font-semibold text-base">
                    Submission Saved
                  </h3>
                </div>
                <p className="text-sm text-slate-600">
                  Thank you. Your {activeForm === 'volunteer' ? 'application' : 'enquiry'} has been recorded for review.
                </p>
                <p className="text-xs font-mono text-slate-500">
                  Ref: {submittedRef}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#174A8B] rounded-lg"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="gi-fullname"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="gi-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gi-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="gi-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organisation.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gi-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Telephone (Optional)
                    </label>
                    <input
                      id="gi-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+211 ..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gi-org"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {activeForm === 'partner'
                        ? 'Organisation / School *'
                        : 'Affiliation (Optional)'}
                    </label>
                    <input
                      id="gi-org"
                      type="text"
                      required={activeForm === 'partner'}
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="School, NGO, or affiliation"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gi-interest"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Area of Interest *
                  </label>
                  <select
                    id="gi-interest"
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                  >
                    {combinedOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="gi-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="gi-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how you would like to collaborate or volunteer..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] disabled:opacity-60 transition-colors"
                >
                  {submitting
                    ? 'Submitting...'
                    : activeForm === 'volunteer'
                      ? 'Submit Volunteer Application'
                      : 'Submit Partnership Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
