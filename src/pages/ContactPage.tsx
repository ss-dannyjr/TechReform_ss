import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitInquiry } from '../lib/cmsService';

export function ContactPage() {
  const { contactSettings } = useAppContext();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  usePageMeta(
    'Contact',
    'Get in touch with TechReform South Sudan in Juba.',
  );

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
    if (message.trim().length < 10) {
      setErrorMsg('Please write a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitInquiry({
        type: 'contact',
        fullName,
        email,
        organisation,
        areaOfInterest: subject,
        message,
      });
      setSubmittedRef(refId);
      setFullName('');
      setEmail('');
      setOrganisation('');
      setMessage('');
    } catch {
      setErrorMsg('Unable to send your message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="relative bg-[#0D2F60] text-white py-14 lg:py-16 overflow-hidden">
        <div className="pointer-events-none absolute right-8 bottom-4 w-64 opacity-30 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F28C28]">
            Contact
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-balance max-w-2xl">
            Get in Touch
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/90 max-w-xl leading-relaxed">
            Reach out regarding school partnerships, training, volunteering, or general enquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#174A8B] text-white rounded-2xl p-7 space-y-5">
              <h2 className="font-display font-bold text-xl">
                Office &amp; Placeholders
              </h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-blue-200">Location</p>
                    <p className="font-medium">{contactSettings.officeLocation}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-blue-200">Email</p>
                    <p className="font-medium">{contactSettings.officialEmail}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-blue-200">Telephone</p>
                    <p className="font-medium">{contactSettings.officialPhone}</p>
                  </div>
                </li>
              </ul>

              <p className="text-xs text-blue-200/80 pt-3 border-t border-white/15">
                Official email, phone, and social links are placeholders pending legal registration.
              </p>
            </div>

            <div className="bg-[#F7F9FC] border border-slate-200 rounded-2xl p-6 text-center space-y-2">
              <MapPin className="w-6 h-6 text-[#F28C28] mx-auto" />
              <p className="font-display font-semibold text-sm text-[#174A8B]">
                Juba, South Sudan
              </p>
              <p className="text-xs text-slate-500">
                Google Maps embed placeholder (4.8594° N, 31.5713° E)
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 bg-[#F7F9FC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl text-[#174A8B] mb-5">
              Send a Message
            </h2>

            {submittedRef ? (
              <div className="bg-white border border-emerald-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <h3 className="font-display font-semibold text-base">
                    Message Sent
                  </h3>
                </div>
                <p className="text-sm text-slate-600">
                  Thank you. Your message has been saved for our team.
                </p>
                <p className="text-xs font-mono text-slate-500">
                  Ref: {submittedRef}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#174A8B] rounded-lg"
                >
                  Send Another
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
                      htmlFor="c-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-org"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Organisation (Optional)
                    </label>
                    <input
                      id="c-org"
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="School or organisation"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Subject *
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="School Technology Clubs">
                        School Technology Clubs
                      </option>
                      <option value="IoT Pilot & Workshops">
                        IoT Pilot &amp; Workshops
                      </option>
                      <option value="Partnerships">Partnerships</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#174A8B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#F28C28] rounded-lg hover:bg-[#DC7816] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
