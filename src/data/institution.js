/**
 * Central institutional configuration for Vennela School of Nursing.
 * NOTE: Unverified institutional details are marked as [PLACEHOLDER] so they
 * can be replaced with official, verified records without inventing facts.
 */

export const INSTITUTION = {
  name: 'Vennela School of Nursing',
  shortName: 'Vennela Nursing',
  tagline: 'Compassion in Care. Excellence in Nursing Education.',
  admissionsStatus: 'Admissions Open — [Academic Year Placeholder]',
  establishedYear: '[Year Placeholder]',
  recognitionText: '[Affiliation / Recognition & Council Approval Details Placeholder]',
  contact: {
    phonePrimary: '+91 93464 10606',
    phoneAdmissions: '+91 93464 10606',
    whatsappNumber: '919346410606', // Replace with digits only (country code + number)
    email: 'info@vennelaschoolofnursing.edu',
    address: '2, SH, Raghavendra Colony, Nalgonda, Telangana 508001',
    officeHours: 'Monday – Saturday, 8:30 AM – 6:00 PM',
  },
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Courses', path: '/courses' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Contact Us', path: '/contact' },
];

export const HERO_PILLARS = [
  {
    title: 'Structured Academic Learning',
    description: 'Guided classroom instruction aligned with recognized nursing curricula.',
  },
  {
    title: 'Nursing Skills Laboratories',
    description: 'Supervised pre-clinical practice using anatomical models and patient care stations.',
  },
  {
    title: 'Clinical Hospital Exposure',
    description: 'Scheduled clinical rotations designed to build bedside confidence and ethics.',
  },
  {
    title: 'Dedicated Faculty Mentoring',
    description: 'Continuous academic guidance, clinical supervision, and student support.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'curriculum',
    title: 'Competency-Focused Nursing Training',
    description:
      'Balanced integration of foundational medical sciences, nursing theory, and supervised practical demonstrations.',
  },
  {
    id: 'labs',
    title: 'Dedicated Practical & Simulation Labs',
    description:
      'Well-organized nursing foundations, anatomy, and community health labs for hands-on skill readiness before hospital postings.',
  },
  {
    id: 'clinical',
    title: 'Supervised Clinical Rotations',
    description:
      'Structured hospital postings at [Affiliated / Parent Hospital Name Placeholder] to develop real-world patient care judgment.',
  },
  {
    id: 'mentorship',
    title: 'Student-Centered Mentorship',
    description:
      'Small-group practical batches, regular academic evaluations, and approachable nursing educators.',
  },
  {
    id: 'ethics',
    title: 'Professional Ethics & Discipline',
    description:
      'Emphasis on patient safety, empathy, communication skills, and ethical nursing conduct.',
  },
  {
    id: 'environment',
    title: 'Safe & Supportive Campus',
    description:
      'Clean academic spaces, library access, and student welfare support tailored for focused healthcare study.',
  },
];

/**
 * Only publish programs officially offered and verified by the institution.
 * Update duration, eligibility, and intake fields with verified institutional figures.
 */
export const PROGRAMS = [
  {
    id: 'gnm',
    badge: 'Diploma Program',
    title: 'General Nursing & Midwifery (GNM)',
    duration: '[Duration Placeholder — e.g., Verified Duration]',
    eligibility: '[Eligibility Criteria Placeholder]',
    intake: '[Approved Intake Placeholder]',
    summary:
      'Prepares students in general nursing care, maternal and child health, community health nursing, and clinical bedside practice.',
    highlights: [
      'Foundations of Nursing & Anatomy',
      'Medical-Surgical & Pediatric Nursing',
      'Midwifery & Community Health Practice',
    ],
  },
  {
    id: 'bsc-nursing',
    badge: 'Undergraduate Degree (If Applicable)',
    title: 'B.Sc. Nursing — [Confirm Availability]',
    duration: '[Duration Placeholder — Confirm if Offered]',
    eligibility: '[Eligibility Criteria Placeholder]',
    intake: '[Approved Intake Placeholder]',
    summary:
      'Comprehensive undergraduate nursing education covering clinical sciences, nursing research, leadership, and hospital rotations.',
    highlights: [
      'Comprehensive Clinical & Health Sciences',
      'Hospital & Community Health Postings',
      'Nursing Management & Research Foundations',
    ],
  },
];

export const FACILITIES_PREVIEW = [
  {
    id: 'smart-classrooms',
    title: 'Smart Lecture Classrooms',
    category: 'Academics',
    description:
      'Spacious, well-ventilated classrooms equipped with audio-visual teaching aids and ergonomic seating for interactive nursing lectures.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern academic classroom prepared for nursing lectures',
  },
  {
    id: 'nursing-lab',
    title: 'Nursing Foundations & Skills Lab',
    category: 'Practical Training',
    description:
      'Equipped with patient care manikins, hospital beds, and clinical demonstration apparatus for mastering core nursing procedures.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    alt: 'Clinical nursing training and medical equipment setup',
  },
  {
    id: 'anatomy-lab',
    title: 'Anatomy & Physiology Demonstration Lab',
    category: 'Sciences',
    description:
      'Dedicated space with anatomical models, charts, and specimens for small-group faculty-guided demonstrations.',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80',
    alt: 'Science and anatomy laboratory environment',
  },
  {
    id: 'library',
    title: 'Medical Library & Reading Room',
    category: 'Learning Resources',
    description:
      'Quiet study environment stocked with nursing textbooks, medical reference volumes, and academic periodicals.',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
    alt: 'Academic library and reading room for students',
  },
];

export const CLINICAL_HIGHLIGHTS = [
  {
    title: 'Supervised Bedside Care',
    detail: 'Students practice vital signs monitoring, patient hygiene, medication safety, and care documentation under clinical tutors.',
  },
  {
    title: 'Multi-Department Rotations',
    detail: 'Planned exposure across Medical, Surgical, Maternity, Pediatric, and Community Health settings at [Partner Hospital Placeholder].',
  },
  {
    title: 'Pre-Clinical Readiness',
    detail: 'Every hospital posting is preceded by lab demonstrations and competency checklists in our skills laboratory.',
  },
];

export const GALLERY_PREVIEW = [
  {
    id: 'g1',
    title: 'Clinical Skills Practice',
    caption: 'Supervised hands-on nursing practice in the skills laboratory.',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    alt: 'Nursing students practicing clinical skills',
  },
  {
    id: 'g2',
    title: 'Interactive Classroom Sessions',
    caption: 'Faculty-led nursing theory and case discussion sessions.',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    alt: 'Students engaged in interactive classroom learning',
  },
  {
    id: 'g3',
    title: 'Laboratory & Diagnostic Training',
    caption: 'Building accuracy and confidence in medical science fundamentals.',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80',
    alt: 'Medical laboratory training session',
  },
  {
    id: 'g4',
    title: 'Campus & Study Spaces',
    caption: 'Focused academic spaces supporting collaborative student growth.',
    image:
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80',
    alt: 'Campus building and student study area',
  },
];

export const FAQS = [
  {
    question: 'What nursing programs are offered at Vennela School of Nursing?',
    answer:
      'Program offerings are published per official institutional approvals. Please verify current intake for GNM and/or B.Sc. Nursing on the Courses page or with the Admissions Office.',
  },
  {
    question: 'Is clinical hospital training included in the curriculum?',
    answer:
      'Yes. Structured clinical rotations and supervised bedside training are an integral part of nursing education, conducted in coordination with [Affiliated Hospital Name Placeholder].',
  },
  {
    question: 'How can prospective students apply for admission?',
    answer:
      'Students can submit an admission enquiry online via the enquiry form or visit the campus Admissions Office during working hours with academic records.',
  },
  {
    question: 'Are hostel or student support facilities available?',
    answer:
      'Details regarding hostel accommodation, transport, and student welfare services can be confirmed directly with the campus administration at [Phone Placeholder].',
  },
];

