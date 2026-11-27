import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseMedical,
  Building2,
  GraduationCap,
  Hospital,
  Microscope,
  Users,
} from 'lucide-react';

const SALIENT_FEATURES = [
  { icon: Users, title: 'Best Faculty', subtitle: '200+ Educators' },
  { icon: Award, title: 'Placements', subtitle: 'Career Support' },
  { icon: Hospital, title: 'Hospital Tie-ups', subtitle: 'Clinical Training' },
  { icon: GraduationCap, title: '1000+ Students', subtitle: 'Active Campus' },
  { icon: BookOpen, title: '5+ Programmes', subtitle: 'Nursing & Allied' },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-[#C1C8D0]/45">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#C1C8D0]/65 pt-10 pb-24 lg:pt-14 lg:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] rounded-full border-[36px] border-[#087E10]/20"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 z-10 py-4 lg:py-10">
              <span className="inline-block rounded-full bg-[#8A0C00] text-white text-xs font-semibold uppercase tracking-wider px-3.5 py-1 mb-5">
                Admissions Open
              </span>
              <h1 className="animate-hero-fade-up font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.2] tracking-tight text-slate-900 max-w-xl">
                Shape the future of healthcare with a nursing degree that truly matters.{' '}
                <span className="text-[#087E10]">Join Vennela School of Nursing.</span>
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center rounded-full bg-[#087E10] hover:bg-[#06630C] text-white font-semibold text-sm sm:text-base px-8 py-3.5 shadow-md transition-all"
                >
                  Apply Now
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#8A0C00] text-[#8A0C00] hover:bg-[#8A0C00] hover:text-white font-semibold text-sm sm:text-base px-7 py-3 transition-all"
                >
                  Explore Courses
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px] flex items-center justify-center rounded-full bg-[#087E10] p-5 sm:p-6 shadow-xl">
                <img
                  src="/images/principal.jpg"
                  alt="Vennela School of Nursing"
                  style={{ borderRadius: '50%', objectFit: 'cover', objectPosition: 'center' }}
                  className="w-full h-full border-4 border-white shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES BAR */}
      <section className="relative z-20 -mt-12 sm:-mt-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-2xl bg-white shadow-[0_14px_40px_-10px_rgba(8,126,16,0.16)] border-2 border-[#C1C8D0] px-6 py-6 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="shrink-0">
              <h2 className="text-base sm:text-lg font-bold text-[#8A0C00]">
                Salient Features
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 flex-1">
              {SALIENT_FEATURES.map((feature, idx) => {
                const Icon = feature.icon;
                const isCrimson = idx % 2 === 1;
                return (
                  <div key={feature.title} className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isCrimson
                          ? 'bg-[#8A0C00]/10 text-[#8A0C00]'
                          : 'bg-[#087E10]/10 text-[#087E10]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="leading-tight">
                      <span className="block text-sm font-bold text-slate-900">
                        {feature.title}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {feature.subtitle}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="relative py-20 lg:py-28 bg-white/85 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 bottom-4 w-72 h-72 sm:w-96 sm:h-96 rounded-full border-[28px] border-[#C1C8D0] border-r-transparent"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="relative max-w-lg mx-auto lg:mx-0 h-[340px] sm:h-[400px] overflow-hidden rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-xl rounded-bl-xl shadow-lg border-4 border-[#C1C8D0]/60">
                <img
                  src="/images/our-motive.jpg"
                  alt="Nursing students and clinical mentor caring for a patient"
                  style={{
                    objectFit: 'cover',
                    objectPosition: '85% 22%',
                    transform: 'scale(1.65)',
                    transformOrigin: '85% 25%',
                  }}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-sm font-bold text-[#8A0C00] tracking-wide uppercase">
                About us
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-slate-900">
                <span className="block font-extrabold">OUR MOTIVE</span>
                <span className="block font-light text-[#087E10]">For best.</span>
              </h2>

              <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg">
                We are committed to nurturing skilled, empathetic healthcare professionals by blending rigorous clinical nursing training with holistic patient care values. Every student receives hands-on hospital mentorship and strong academic guidance.
              </p>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 rounded-full border-2 border-[#087E10] px-5 py-2.5 text-sm font-semibold text-[#087E10] hover:bg-[#087E10] hover:text-white transition-colors group"
                >
                  <span>Read More</span>
                  <span className="w-5 h-5 rounded-full bg-[#8A0C00] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-20 lg:py-24 bg-[#C1C8D0]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Why Choose Us?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed">
              Discover our world-class facilities designed to shape your nursing career.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 text-center">
                Our Facilities
              </h3>
              <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[400px] lg:h-[400px] shrink-0">
                <img
                  src="/images/services-collage.jpg"
                  alt="Vennela School of Nursing — Courses, Healthcare Services, Nursing Lab, and Hostel & Campus"
                  style={{
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    border: '8px solid #0F7B49',
                  }}
                  className="w-full h-full shadow-xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                <div className="space-y-6 sm:mt-8">
                  <div className="rounded-2xl bg-[#2B3A67] text-white p-6 shadow-md border-2 border-[#2B3A67] hover:shadow-lg transition-all">
                    <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center mb-4">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                      Courses
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Offering B.Sc. Nursing, GNM, and Paramedical Diploma programs with structured clinical exposure.
                    </p>
                    <Link
                      to="/courses"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#2B3A67] hover:bg-[#EEC643] hover:text-slate-900 transition-colors"
                    >
                      <span>More about us</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="rounded-2xl bg-[#8A0C00] text-white p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center mb-4">
                      <Microscope className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                      Nursing Lab
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-red-50/90 leading-relaxed">
                      Hands-on nursing foundations and clinical simulation labs designed to build bedside competency.
                    </p>
                    <Link
                      to="/facilities"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#8A0C00] hover:bg-red-50 transition-colors"
                    >
                      <span>More about us</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="rounded-2xl bg-[#087E10] text-white p-7 shadow-lg flex flex-col justify-between min-h-[270px]">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center mb-5">
                        <BriefcaseMedical className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold uppercase tracking-wide text-white">
                        Healthcare Services
                      </h3>
                      <p className="mt-2.5 text-sm text-green-50/90 leading-relaxed">
                        Integrated hospital care, clinical mentoring, Ayurveda wellness support, and a well-equipped medical library for students and patients.
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        to="/facilities"
                        className="inline-flex items-center gap-2 rounded-full bg-white text-[#087E10] hover:bg-green-50 px-4 py-2 text-xs font-bold transition-colors"
                      >
                        <span>More about us</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#EEC643] p-6 shadow-md border-2 border-[#EEC643] hover:shadow-lg transition-all">
                    <div className="w-11 h-11 rounded-xl bg-slate-900/10 text-slate-900 flex items-center justify-center mb-4">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                      Hostel &amp; Campus
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      Safe hostel complexes with 24-hour security, clean dining, and supportive student care.
                    </p>
                    <Link
                      to="/facilities"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 hover:bg-[#8A0C00] hover:text-white transition-colors"
                    >
                      <span>More about us</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
