import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, CheckCircle2, HeartPulse, ShieldCheck, Users } from 'lucide-react';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    description:
      'Structured classroom instruction aligned with nursing and paramedical curricula, supported by regular assessments.',
  },
  {
    icon: HeartPulse,
    title: 'Clinical & Holistic Care',
    description:
      'Blending modern clinical nursing practices with holistic healthcare values and patient-centered empathy.',
  },
  {
    icon: Users,
    title: 'Dedicated Faculty Mentoring',
    description:
      'Experienced nursing educators and clinical tutors guiding students through theory and bedside practice.',
  },
  {
    icon: ShieldCheck,
    title: 'Ethics & Discipline',
    description:
      'Strong focus on patient safety, professional conduct, and compassionate service in every clinical setting.',
  },
];

export default function AboutPage() {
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
            <Award className="w-4 h-4" />
            About Our Institution
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Vennela School of{' '}
            <span className="font-light text-[#087E10]">Nursing.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Empowering future healthcare professionals through structured nursing education, hands-on laboratory training, and supervised hospital exposure.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="h-[360px] sm:h-[420px] overflow-hidden rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-xl rounded-bl-xl shadow-lg border-4 border-[#C1C8D0]/60">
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
              <span className="text-sm font-bold uppercase text-[#8A0C00]">Our Motive &amp; Mission</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Building Competent &amp; <span className="font-light text-[#087E10]">Compassionate Nurses.</span>
              </h2>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                Vennela School of Nursing is committed to preparing skilled nursing and allied healthcare professionals who serve communities with clinical accuracy, integrity, and empathy.
              </p>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Our academic model integrates foundational medical sciences, dedicated skills laboratory demonstrations, and supervised clinical rotations at affiliated healthcare facilities.
              </p>

              <div className="mt-6 rounded-xl bg-[#C1C8D0]/30 border-2 border-[#C1C8D0] p-4 text-xs sm:text-sm text-slate-700">
                <span className="font-bold text-[#8A0C00] block mb-1">
                  Affiliation &amp; Recognition
                </span>
                [Update with verified State Nursing Council / INC / University affiliation details]
              </div>

              <ul className="mt-6 space-y-2.5">
                {[
                  'Pre-clinical practice in dedicated nursing foundations & anatomy labs',
                  'Scheduled clinical postings with bedside supervision',
                  'Supportive campus environment focused on student welfare',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#087E10] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 lg:py-20 bg-[#C1C8D0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase text-[#8A0C00]">Core Values</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Our Educational <span className="font-light text-[#087E10]">Pillars.</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              const isCrimson = idx % 2 === 1;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-6 shadow-sm hover:shadow-md transition-all ${
                    isCrimson
                      ? 'bg-[#8A0C00] text-white'
                      : 'bg-white border-2 border-[#C1C8D0] hover:border-[#087E10]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                      isCrimson
                        ? 'bg-white/15 text-white'
                        : 'bg-[#087E10]/10 text-[#087E10]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`text-base font-bold ${isCrimson ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isCrimson ? 'text-red-50/90' : 'text-slate-600'}`}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white font-semibold text-sm px-7 py-3 transition-colors"
            >
              <span>Explore Nursing &amp; Paramedical Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

