import { HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';
import ProductEnquiry from './ProductEnquiry';

export default function RequestQuoteCTA({
  selectedMaterial,
  selectedGrade = '',
  selectedForm = '',
  selectedProduct = '',
  materialName = 'Stainless Steel',
  onScrollToForm,
}) {
  return (
    <>
      {/* SECTION 12: Full-width dark navy CTA section */}
      <section className="py-14 sm:py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-accent text-white mb-3">
                REQUEST A QUOTE
              </span>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                Ready to price your requirement?
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3 leading-relaxed">
                Share your grade, form, size and quantity requirements. Our team will help you with product information and quotation details.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={onScrollToForm}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt className="text-white" size={13} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-filled WhatsApp Quote Form */}
      <ProductEnquiry
        preselectedMaterial={selectedMaterial || selectedProduct || materialName}
        preselectedGrade={selectedGrade}
        preselectedForm={selectedForm}
        heading={`Request a Quote for ${materialName}`}
        subheading={`Enter your ${materialName} grade, form, dimensions, and quantity to send your enquiry via WhatsApp (+91 94268 77168).`}
      />
    </>
  );
}
