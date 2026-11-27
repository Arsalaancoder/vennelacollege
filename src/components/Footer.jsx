import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();
const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Vennela+School+of+Nursing,+2,+SH,+Raghavendra+Colony,+Nalgonda,+Telangana+508001&t=&z=15&ie=UTF8&iwloc=&output=embed';
const MAP_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=Vennela+School+of+Nursing,+2,+SH,+Raghavendra+Colony,+Nalgonda,+Telangana+508001';

export default function Footer() {
  return (
    <footer className="bg-[#087E10] text-white border-t-4 border-[#8A0C00] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-white">Vennela School of Nursing.</h3>
            <p className="mt-2 text-sm text-emerald-100/85 leading-relaxed max-w-sm">
              Dedicated to nursing education, clinical excellence, and holistic healthcare training.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-3">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/colleges" className="hover:text-white transition-colors">
                  Colleges
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-3">
              Contact Information
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/90">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-200 shrink-0" />
                <a href="tel:+919346410606" className="hover:text-white transition-colors">
                  +91 93464 10606
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-200 shrink-0" />
                <span>info@vennelaschoolofnursing.edu</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-200 shrink-0 mt-0.5" />
                <span>2, SH, Raghavendra Colony, Nalgonda, Telangana 508001</span>
              </li>
              <li className="text-xs text-emerald-100/80 pl-6">
                Hours: Monday – Saturday, 8:30 AM – 6:00 PM
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-3">
              Campus Location
            </h4>
            <div className="rounded-xl overflow-hidden border border-white/20 shadow-sm bg-white/10">
              <iframe
                title="Vennela School of Nursing Location Map"
                src={MAP_EMBED_URL}
                className="w-full h-40 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-emerald-100 hover:text-white underline underline-offset-4"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-100/80">
          <p>&copy; {CURRENT_YEAR} Vennela School of Nursing. All rights reserved.</p>
          <p>Nursing College &amp; Healthcare Services</p>
        </div>
      </div>
    </footer>
  );
}
