import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Hospital,
  Microscope,
  MonitorPlay,
  UtensilsCrossed,
} from 'lucide-react';

const FACILITIES = [
  {
    icon: Microscope,
    title: 'Nursing Labs',
    description:
      'Well-equipped Nursing Foundations, Anatomy, and Community Health labs with manikins and clinical apparatus for hands-on skill mastery.',
    variant: 'green',
  },
  {
    icon: BookOpen,
    title: 'Digital Library',
    description:
      'Extensive collection of nursing textbooks, medical reference journals, e-resources, and quiet reading spaces for focused study.',
    variant: 'white',
  },
  {
    icon: UtensilsCrossed,
    title: 'Hostel & Mess',
    description:
      'Safe, hygienic residential hostel facilities with 24/7 security, nutritious mess dining, and supportive wardens.',
    variant: 'crimson',
  },
  {
    icon: Hospital,
    title: 'Hospital Tie-ups (Clinical Exposure)',
    description:
      'Scheduled clinical rotations across multi-specialty partner hospitals for supervised bedside care and real-world medical experience.',
    variant: 'green',
  },
  {
    icon: MonitorPlay,
    title: 'Smart Classrooms',
    description:
      'Spacious, well-ventilated lecture halls featuring digital interactive displays, audio-visual aids, and ergonomic seating.',
    variant: 'white',
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-[#C1C8D0]/45">
      {/* Page Header */}
      <section className="relative bg-[#C1C8D0]/65 py-14 sm:py-20 border-b border-[#C1C8D0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border-[28px] border-[#087E10]/20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#8A0C00] text-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            Campus Infrastructure
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Our World-Class{' '}
            <span className="font-light text-[#087E10]">Facilities.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
            Designed to provide nursing and paramedical students with modern laboratories, digital learning tools, comfortable accommodation, and real hospital exposure.
          </p>
        </div>
      </section>

      {/* CSS Grid Facilities Cards */}
      <section className="py-16 lg:py-20 bg-[#C1C8D0]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FACILITIES.map((facility) => {
              const Icon = facility.icon;
              const isGreen = facility.variant === 'green';
              const isCrimson = facility.variant === 'crimson';

              return (
                <div
                  key={facility.title}
                  className={`rounded-2xl p-7 transition-all flex flex-col justify-between ${
                    isGreen
                      ? 'bg-[#087E10] text-white shadow-lg'
                      : isCrimson
                      ? 'bg-[#8A0C00] text-white shadow-lg'
                      : 'bg-white border-2 border-[#C1C8D0] text-slate-900 hover:border-[#087E10] hover:shadow-md'
                  }`}
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                        isGreen || isCrimson
                          ? 'bg-white/15 text-white'
                          : 'bg-[#087E10]/10 text-[#087E10]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2
                      className={`text-xl font-bold ${
                        isGreen || isCrimson ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {facility.title}
                    </h2>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isGreen || isCrimson ? 'text-white/90' : 'text-slate-600'
                      }`}
                    >
                      {facility.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white font-semibold text-sm px-7 py-3.5 transition-colors"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
