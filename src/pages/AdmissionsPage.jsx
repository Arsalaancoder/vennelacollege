import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, GraduationCap, Send, ShieldCheck } from 'lucide-react';

const ELIGIBILITY_CRITERIA = [
  {
    program: 'B.Sc. Nursing (4 Years)',
    criteria: '10+2 / Intermediate with Physics, Chemistry & Biology (BiPC) and minimum 45% aggregate marks as per nursing council norms.',
  },
  {
    program: 'GNM — General Nursing & Midwifery (3 Years)',
    criteria: '10+2 in any stream (Science preferred) with minimum 40% aggregate marks and age between 17 and 35 years.',
  },
  {
    program: 'Paramedical & Allied Health Diplomas (2 Years)',
    criteria: '10th / SSC or 10+2 pass from a recognized board as per State Paramedical Board guidelines.',
  },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry or Application Form',
    detail: 'Fill out the online enquiry form below or collect the application prospectus from the Admissions Office.',
  },
  {
    step: '02',
    title: 'Document Verification',
    detail: 'Provide academic mark sheets, transfer certificate, and photo ID for eligibility verification.',
  },
  {
    step: '03',
    title: 'Counseling & Personal Interaction',
    detail: 'Meet with our academic counselors to finalize your chosen nursing or paramedical program.',
  },
  {
    step: '04',
    title: 'Seat Confirmation & Enrollment',
    detail: 'Complete fee formalities and receive your official admission confirmation and academic schedule.',
  },
];

const PROGRAM_OPTIONS = [
  'B.Sc. Nursing',
  'General Nursing & Midwifery (GNM)',
  'DMLT — Medical Laboratory Technology',
  'DMIT — Medical Imaging Technology',
  'DOA — Ophthalmic Assistant',
  'DANS — Anesthesia Technology',
  'DMST — Operation Theatre & Sterilization Technology',
  'D-Dialysis — Dialysis Technology',
  'D-Cardio — Cardiovascular & ECG Technology',
];

export default function AdmissionsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'B.Sc. Nursing',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#C1C8D0]/45">
      {/* Hero Section */}
      <section className="relative bg-[#C1C8D0]/65 py-14 sm:py-20 border-b border-[#C1C8D0] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border-[28px] border-[#087E10]/20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#8A0C00] text-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            Vennela School of Nursing
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Admissions <span className="font-light text-[#087E10]">Open.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
            Applications are invited for our Nursing and Paramedical programs. Review the eligibility criteria, follow our simple admission steps, and submit an enquiry.
          </p>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-14 lg:py-16 bg-white/85 border-b border-[#C1C8D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <ShieldCheck className="w-6 h-6 text-[#8A0C00]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Eligibility Criteria
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ELIGIBILITY_CRITERIA.map((item, idx) => (
              <div
                key={item.program}
                className={`rounded-2xl p-6 transition-all ${
                  idx === 0
                    ? 'bg-[#087E10] text-white shadow-md'
                    : idx === 1
                    ? 'bg-[#8A0C00] text-white shadow-md'
                    : 'bg-white border-2 border-[#C1C8D0] text-slate-900'
                }`}
              >
                <h3 className={`text-base font-bold ${idx < 2 ? 'text-white' : 'text-[#087E10]'}`}>
                  {item.program}
                </h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${idx < 2 ? 'text-white/90' : 'text-slate-600'}`}>
                  {item.criteria}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Admission Process + Enquiry Form */}
      <section className="py-16 lg:py-20 bg-[#C1C8D0]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Step-by-Step Admission Process */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <ClipboardCheck className="w-6 h-6 text-[#087E10]" />
              <span>Step-by-Step Admission Process</span>
            </h2>

            <div className="mt-7 space-y-4">
              {ADMISSION_STEPS.map((item, idx) => {
                const isCrimson = idx % 2 === 1;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-5 flex items-start gap-4"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl text-white font-bold text-sm flex items-center justify-center shrink-0 ${
                        isCrimson ? 'bg-[#8A0C00]' : 'bg-[#087E10]'
                      }`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white border-2 border-[#C1C8D0] p-6 sm:p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8A0C00]">
                Quick Enquiry
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Submit your contact details and preferred course to receive admission guidance.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl bg-[#087E10]/10 border-2 border-[#087E10] p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#087E10] mx-auto" />
                  <h3 className="text-lg font-bold text-slate-900">Enquiry Submitted</h3>
                  <p className="text-sm text-slate-700">
                    Thank you, <strong>{form.name}</strong>. Our admissions team will contact you regarding{' '}
                    <strong>{form.course}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', course: 'B.Sc. Nursing' });
                    }}
                    className="mt-3 inline-flex items-center justify-center rounded-full bg-[#087E10] text-white text-xs font-semibold px-5 py-2"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="adm-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Name *
                    </label>
                    <input
                      id="adm-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@example.com"
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-course" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Course Selection
                    </label>
                    <select
                      id="adm-course"
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                      className="w-full rounded-xl border border-[#C1C8D0] bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#087E10]"
                    >
                      {PROGRAM_OPTIONS.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#087E10] hover:bg-[#8A0C00] text-white font-semibold text-sm px-6 py-3 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
