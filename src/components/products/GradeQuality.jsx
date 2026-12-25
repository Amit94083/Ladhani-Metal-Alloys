import { FaCertificate, FaMicroscope, FaCheckDouble, FaFileExport } from 'react-icons/fa';

const GRADE_QUALITY_CARDS = [
  {
    icon: FaCertificate,
    title: 'Material Test Certificates',
    desc: 'Originating Mill Test Certificates (MTC) supplied with consignments verifying chemical and mechanical test values.',
  },
  {
    icon: FaMicroscope,
    title: 'PMI & Spectro',
    desc: 'Positive Material Identification (PMI) and spectro-grade confirmation prior to dispatch on customer request.',
  },
  {
    icon: FaCheckDouble,
    title: 'Third-party Inspection',
    desc: 'Independent laboratory witnessing, ultrasonic/dimensional inspection, and chemical testing arranged on enquiry.',
  },
  {
    icon: FaFileExport,
    title: 'Export Documentation',
    desc: 'Packing lists, commercial documentation, and compliant quality paperwork prepared against project requirements.',
  },
];

export default function GradeQuality({ grade }) {
  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            CERTIFIED QUALITY
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Quality and Reliability You Can Trust.
          </h2>
        </div>

        {/* Highlighted certification panel */}
        <div className="rounded-xl border border-gray-200 bg-bg p-5 sm:p-7 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0">
              <FaCertificate size={22} />
            </div>
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-accent text-white mb-1.5">
                Ladhani Metal Alloys
              </span>
              <h3 className="font-display font-bold text-primary text-base sm:text-lg">
                ISO 9001:2015 Certified Company
              </h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed mt-1 max-w-2xl">
                All {grade.name} ({grade.uns}) supplies follow our ISO 9001:2015 quality management commitment with Mill Test Certificates and visual/dimensional checks prior to dispatch.
              </p>
            </div>
          </div>
        </div>

        {/* Four supporting cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GRADE_QUALITY_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-accent/40 hover:shadow-sm transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-light text-accent flex items-center justify-center mb-3">
                <card.icon size={16} />
              </div>
              <h4 className="font-display font-bold text-primary text-sm sm:text-base mb-1.5">
                {card.title}
              </h4>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
