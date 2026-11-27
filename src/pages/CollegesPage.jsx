import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  Hospital,
  MapPin,
  Microscope,
  Phone,
  Stethoscope,
} from 'lucide-react';

const COLLEGES = [
  {
    id: 'siddhartha-paramedical',
    badge: 'Paramedical & Allied Health',
    title: 'Siddhartha Paramedical Colleges',
    location: 'Nalgonda, Telangana',
    sponsoringBody: 'Siddhartha Educational Society',
    program: 'DMLT, DMIT, DOA, DANS, DMST, D-Dialysis & D-Cardio',
    description:
      'State-recognized paramedical institution in Nalgonda providing multi-disciplinary technical diploma and allied healthcare education across laboratory diagnostics, medical imaging, ophthalmic care, dialysis, and cardiac technology.',
    highlights: [
      '7 Specialized Paramedical & Allied Health Diploma Programs',
      'Advanced Skill, Diagnostic & Clinical Simulation Labs',
      'Clinical Tie-ups with Multi-Specialty & Tertiary Care Hospitals',
      'Dedicated Placement Assistance & Experienced Faculty Mentorship',
    ],
    variant: 'crimson',
    icon: Microscope,
  },
  {
    id: 'vennela-gnm',
    badge: 'Nursing Diploma',
    title: 'Vennela School of Nursing',
    location: '2, SH, Raghavendra Colony, Nalgonda',
    sponsoringBody: 'Vennela Nursing Institution',
    program: 'General Nursing & Midwifery (GNM — 3 Years)',
    description:
      'Focused on practical bedside nursing, maternal and child health, midwifery, and community healthcare service with structured pre-clinical and hospital postings.',
    highlights: [
      '3-Year GNM Diploma Program',
      'Maternal, Pediatric & Community Health Training',
      'Nursing Foundations & Anatomy Demonstration Labs',
      'Supervised Bedside Clinical Rotations',
    ],
    variant: 'white',
    icon: Hospital,
  },
  {
    id: 'vennela-bsc',
    badge: 'Undergraduate Nursing',
    title: 'Vennela College of Nursing',
    location: 'Nalgonda, Telangana',
    sponsoringBody: 'Vennela Nursing Institution',
    program: 'B.Sc. Nursing (4 Years)',
    description:
      'Dedicated to undergraduate nursing education, combining medical sciences, nursing research, leadership, and supervised multi-specialty hospital rotations.',
    highlights: [
      '4-Year B.Sc. Nursing Degree Curriculum',
      'Smart Classrooms & Digital Medical Library',
      'Comprehensive ICU, OT & Ward Clinical Exposure',
      'Career Counseling & Hospital Placement Support',
    ],
    variant: 'green',
    icon: GraduationCap,
  },
];

const SIDDHARTHA_DETAILS = [
  {
    label: 'Campus Location',
    value: 'Raghavendra Colony / Hyderabad Road, Nalgonda, Telangana 508001',
    icon: MapPin,
  },
  {
    label: 'Accreditation & Status',
    value: 'State-approved & officially recognized paramedical institution',
    icon: Award,
  },
  {
    label: 'Clinical Exposure',
    value: 'Multi-specialty hospital tie-ups, ICU/OT & diagnostic lab training',
    icon: Stethoscope,
  },
  {
    label: 'Admissions Helpline',
    value: '+91 93464 10606 (Mon–Sat, 8:30 AM – 6:00 PM)',
    icon: Phone,
  },
];

export default function CollegesPage() {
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
            Our Institutions
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Our <span className="font-light text-[#087E10]">Colleges.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
            Explore our constituent nursing and paramedical institutions in Nalgonda, Telangana — offering degree nursing, GNM diploma, and allied health technician programs.
          </p>
        </div>
      </section>

      {/* Featured Institution Spotlight: Siddhartha Paramedical Colleges */}
      <section className="py-14 bg-white/90 border-b border-[#C1C8D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#C1C8D0]/30 border-2 border-[#C1C8D0] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#8A0C00] text-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  Featured Institution Details
                </span>
                <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-slate-900">
                  Siddhartha Paramedical Colleges
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Located in Nalgonda, Telangana (sponsored by Siddhartha Educational Society), Siddhartha Paramedical Colleges delivers practical, career-ready allied healthcare diplomas including <strong>DMLT, DMIT, DOA, DANS, DMST, D-Dialysis, and D-Cardio</strong> backed by diagnostic laboratories and hospital clinical tie-ups.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/admissions"
                    className="inline-flex items-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white text-sm font-semibold px-6 py-3 transition-colors"
                  >
                    <span>Apply for Admissions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#087E10] text-[#087E10] hover:bg-[#087E10] hover:text-white text-sm font-semibold px-6 py-2.5 transition-colors"
                  >
                    <span>Explore Paramedical Courses</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {SIDDHARTHA_DETAILS.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <div
                      key={detail.label}
                      className="rounded-xl bg-white border border-[#C1C8D0] p-4 flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#087E10]/10 text-[#087E10] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8A0C00]">
                          {detail.label}
                        </span>
                        <span className="block text-xs sm:text-sm font-medium text-slate-800 mt-0.5">
                          {detail.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colleges Grid */}
      <section className="py-16 lg:py-20 bg-[#C1C8D0]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COLLEGES.map((college) => {
              const Icon = college.icon;
              const isGreen = college.variant === 'green';
              const isCrimson = college.variant === 'crimson';

              return (
                <div
                  key={college.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                    isGreen
                      ? 'bg-[#087E10] text-white shadow-lg'
                      : isCrimson
                      ? 'bg-[#8A0C00] text-white shadow-lg'
                      : 'bg-white border-2 border-[#C1C8D0] text-slate-900 hover:border-[#087E10] hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                          isGreen || isCrimson
                            ? 'bg-white/15 text-white'
                            : 'bg-[#087E10]/10 text-[#087E10]'
                        }`}
                      >
                        {college.badge}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isGreen || isCrimson
                            ? 'bg-white/15 text-white'
                            : 'bg-[#8A0C00]/10 text-[#8A0C00]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h2
                      className={`text-2xl font-bold leading-snug ${
                        isGreen || isCrimson ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {college.title}
                    </h2>
                    <p
                      className={`mt-1 text-xs flex items-center gap-1.5 ${
                        isGreen || isCrimson ? 'text-white/80' : 'text-slate-500'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{college.location}</span>
                    </p>
                    <p
                      className={`mt-2 text-xs font-semibold uppercase tracking-wide ${
                        isGreen || isCrimson ? 'text-white/90' : 'text-[#8A0C00]'
                      }`}
                    >
                      {college.program}
                    </p>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isGreen || isCrimson ? 'text-white/90' : 'text-slate-600'
                      }`}
                    >
                      {college.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {college.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 text-xs sm:text-sm ${
                            isGreen || isCrimson ? 'text-white/95' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isGreen || isCrimson ? 'text-white/80' : 'text-[#087E10]'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-7 pt-5 border-t flex items-center justify-between gap-3 ${
                      isGreen || isCrimson ? 'border-white/15' : 'border-[#C1C8D0]'
                    }`}
                  >
                    <Link
                      to="/courses"
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                        isGreen
                          ? 'bg-white text-[#087E10] hover:bg-green-50'
                          : isCrimson
                          ? 'bg-white text-[#8A0C00] hover:bg-red-50'
                          : 'bg-[#087E10] text-white hover:bg-[#8A0C00]'
                      }`}
                    >
                      <span>View Courses</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/admissions"
                      className={`text-xs font-semibold underline-offset-4 hover:underline ${
                        isGreen || isCrimson ? 'text-white' : 'text-[#8A0C00]'
                      }`}
                    >
                      Admissions
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
