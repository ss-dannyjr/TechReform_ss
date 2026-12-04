import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { BrandFullLockup, SouthSudanOutline } from './BrandMark';

export function Footer() {
  const { contactSettings } = useAppContext();

  return (
    <footer className="bg-[#0D2F60] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Identity */}
          <div className="space-y-3">
            <BrandFullLockup darkBackground />
            <p className="text-sm text-blue-100/85 leading-relaxed max-w-xs">
              Advancing inclusive digital transformation in South Sudan through practical technology education and innovation.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-6 text-sm text-blue-100/90">
            <div className="space-y-2.5">
              <p className="font-display font-semibold text-xs uppercase tracking-wider text-white">
                Explore
              </p>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="hover:text-[#F28C28] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/programmes" className="hover:text-[#F28C28] transition-colors">
                    Programmes
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[#F28C28] transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/news" className="hover:text-[#F28C28] transition-colors">
                    News
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <p className="font-display font-semibold text-xs uppercase tracking-wider text-white">
                Connect
              </p>
              <ul className="space-y-2">
                <li>
                  <Link to="/get-involved" className="hover:text-[#F28C28] transition-colors">
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F28C28] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 text-blue-200/80 hover:text-[#F28C28] transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-2.5 text-sm text-blue-100/90">
            <p className="font-display font-semibold text-xs uppercase tracking-wider text-white">
              Contact
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                <span>{contactSettings.officeLocation}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                <span>{contactSettings.officialEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                <span>{contactSettings.officialPhone}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#0A244A] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SouthSudanOutline className="w-8 h-7 shrink-0" />
            <p className="font-display text-xs sm:text-sm text-white/95">
              &ldquo;Technology should create opportunities, not barriers.&rdquo;
            </p>
          </div>
          <p className="text-xs text-blue-200/75">
            &copy; {new Date().getFullYear()} TechReform South Sudan
          </p>
        </div>
      </div>
    </footer>
  );
}
