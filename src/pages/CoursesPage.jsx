import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartPulse,
  Microscope,
  Stethoscope,
} from 'lucide-react';

const COURSE_CATEGORIES = ['All Programs', 'Nursing Programs', 'Paramedical Diplomas'];

const COURSES_LIST = [
  {
    id: 'bsc-nursing',
    category: 'Nursing Programs',
    badge: 'Undergraduate Degree',
    title: 'B.Sc. Nursing',
    duration: '4 Years',
    eligibility: '10+2 (BiPC / Science) with Physics, Chemistry & Biology',
    description:
      'Comprehensive undergraduate nursing degree combining medical sciences, clinical nursing care, community health, research, and supervised hospital rotations.',
    highlights: [
      'Anatomy, Physiology & Nursing Foundations',
      'Medical-Surgical, Pediatric & Obstetric Nursing',
      'Hospital Clinical Postings & Community Health',
    ],
    featured: true,
  },
  {
    id: 'gnm',
    category: 'Nursing Programs',
    badge: 'Nursing Diploma',
    title: 'General Nursing & Midwifery (GNM)',
    duration: '3 Years',
    eligibility: '10+2 in any stream (Science preferred) as per norms',
    description:
      'Career-focused nursing diploma preparing skilled bedside nurses in general nursing care, maternal and child health, and community healthcare.',
    highlights: [
      'Foundations of Nursing & First Aid',
      'Midwifery & Maternity Care Training',
      'Supervised Clinical & Hospital Rotations',
    ],
    featured: false,
  },
  {
    id: 'dmlt',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'DMLT — Medical Laboratory Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Hands-on diagnostic training in clinical pathology, hematology, biochemistry, and microbiology specimen testing.',
    highlights: [
      'Clinical Pathology & Hematology',
      'Biochemistry & Microbiology Diagnostics',
      'Diagnostic Laboratory Instrumentation',
    ],
    featured: false,
  },
  {
    id: 'dmit',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'DMIT — Medical Imaging Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Specialized training in X-ray radiography, diagnostic imaging procedures, radiation safety, and imaging equipment handling.',
    highlights: [
      'Radiographic Positioning & X-Ray Technique',
      'Diagnostic Imaging & Radiation Safety',
      'Hospital Radiology Department Exposure',
    ],
    featured: false,
  },
  {
    id: 'doa',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'DOA — Ophthalmic Assistant',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Prepares ophthalmic assistants in vision testing, slit-lamp examination support, refraction, and eye care clinic assistance.',
    highlights: [
      'Ocular Anatomy & Vision Screening',
      'Refraction & Slit-Lamp Equipment Handling',
      'Eye Care Clinic & Surgical Assistance',
    ],
    featured: false,
  },
  {
    id: 'dans',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'DANS — Anesthesia Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Trains technical support staff in anesthesia workstation preparation, airway equipment, patient monitoring, and peri-operative assistance.',
    highlights: [
      'Anesthesia Equipment & Monitoring',
      'Pre-Operative & Post-Operative Support',
      'Operation Theatre Safety Protocols',
    ],
    featured: false,
  },
  {
    id: 'dmst',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'DMST — Operation Theatre & Sterilization Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Focused training in surgical instrument sterilization, aseptic techniques, CSSD workflows, and operation theatre support.',
    highlights: [
      'Aseptic & Sterilization Protocols (CSSD)',
      'Surgical Instrument Preparation',
      'Operation Theatre Assistance',
    ],
    featured: false,
  },
  {
    id: 'd-dialysis',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'D-Dialysis — Dialysis Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Equips technicians to operate hemodialysis machines, monitor renal care patients, and maintain dialysis unit hygiene.',
    highlights: [
      'Renal Anatomy & Hemodialysis Principles',
      'Dialysis Machine Setup & Maintenance',
      'Patient Monitoring in Nephrology Units',
    ],
    featured: false,
  },
  {
    id: 'd-cardio',
    category: 'Paramedical Diplomas',
    badge: 'Paramedical Diploma',
    title: 'D-Cardio — Cardiovascular & ECG Technology',
    duration: '2 Years',
    eligibility: '10th / 10+2 (as per Paramedical Board norms)',
    description:
      'Practical training in ECG recording, cardiac monitoring support, stress testing assistance, and cardiovascular care workflows.',
    highlights: [
      'ECG & Cardiac Monitoring Techniques',
      'Cardiac Diagnostic Unit Support',
      'Emergency & ICU Equipment Familiarity',
    ],
    featured: false,
  },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState('All Programs');

  const filteredCourses =
    activeCategory === 'All Programs'
      ? COURSES_LIST
      : COURSES_LIST.filter((c) => c.category === activeCategory);

  return (
    <div className="bg-white">
      {/* Page Hero Banner */}
      <section className="relative bg-[#C1C8D0]/65 py-14 sm:py-20 border-b border-[#C1C8D0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border-[28px] border-[#087E10]/20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#8A0C00] text-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            Academic Programmes
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Nursing &amp; Paramedical{' '}
            <span className="font-light text-[#087E10]">Courses.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
            Explore our nursing degree, diploma, and allied healthcare programs designed with classroom theory, laboratory practice, and supervised hospital training.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#087E10] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-[#C1C8D0] hover:border-[#8A0C00] hover:text-[#8A0C00]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 lg:py-20 bg-[#C1C8D0]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
                  course.featured
                    ? 'bg-[#087E10] text-white shadow-lg'
                    : 'bg-white border-2 border-[#C1C8D0] text-slate-900 hover:border-[#8A0C00] hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        course.featured
                          ? 'bg-white/15 text-white'
                          : 'bg-[#8A0C00]/10 text-[#8A0C00]'
                      }`}
                    >
                      {course.badge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        course.featured ? 'text-green-100' : 'text-slate-600'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  <h2
                    className={`mt-4 text-xl font-bold leading-snug ${
                      course.featured ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {course.title}
                  </h2>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      course.featured ? 'text-green-50/90' : 'text-slate-600'
                    }`}
                  >
                    {course.description}
                  </p>

                  <div
                    className={`mt-4 rounded-xl p-3 text-xs ${
                      course.featured
                        ? 'bg-white/10 text-green-50'
                        : 'bg-[#C1C8D0]/25 border border-[#C1C8D0] text-slate-700'
                    }`}
                  >
                    <span className="font-semibold block mb-0.5">Eligibility:</span>
                    {course.eligibility}
                  </div>

                  <ul className="mt-4 space-y-2">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2 text-xs sm:text-sm ${
                          course.featured ? 'text-green-50' : 'text-slate-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            course.featured ? 'text-green-200' : 'text-[#087E10]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between ${
                    course.featured ? 'border-white/15' : 'border-[#C1C8D0]'
                  }`}
                >
                  <Link
                    to="/admissions"
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      course.featured
                        ? 'bg-white text-[#087E10] hover:bg-green-50'
                        : 'bg-[#087E10] text-white hover:bg-[#8A0C00]'
                    }`}
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span
                    className={`text-xs font-medium ${
                      course.featured ? 'text-green-100' : 'text-[#8A0C00]'
                    }`}
                  >
                    {course.category === 'Nursing Programs' ? (
                      <Stethoscope className="w-4 h-4 inline" />
                    ) : (
                      <Microscope className="w-4 h-4 inline" />
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA Strip */}
      <section className="py-14 bg-[#F4F6F5] border-t border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0F7B49] text-white flex items-center justify-center shrink-0">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Need Guidance Choosing a Program?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Contact the Vennela School of Nursing admissions desk for eligibility, fee details, and counseling.
              </p>
            </div>
          </div>
          <Link
            to="/admissions"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F7B49] hover:bg-[#0A5C36] text-white font-semibold text-sm px-6 py-3 shrink-0 transition-colors"
          >
            <span>Enquire for Admission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

