import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import { INSTITUTION } from '../data/institution';

export default function PlaceholderPage({ title, description }) {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#F0FDFA] border border-teal-200 text-[#0D9488] flex items-center justify-center mx-auto mb-5">
            <Construction className="w-7 h-7" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            {INSTITUTION.name}
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B3B66]">
            {title}
          </h1>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B3B66] hover:bg-[#12548E] text-white text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

