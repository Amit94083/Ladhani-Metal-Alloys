import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.`;
  const phoneUrl = `tel:${companyInfo.phone.replace(/\s/g, '')}`;

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-5 z-40 flex flex-col gap-2.5 sm:gap-3">
      {/* Phone Call Button - Above WhatsApp */}
      <a
        href={phoneUrl}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CC1414] text-white shadow-xl shadow-[#CC1414]/30 flex items-center justify-center hover:scale-110 transition-transform duration-300 group relative animate-pulse-slow"
        aria-label="Call Us"
      >
        <FaPhone size={20} className="transform rotate-[90deg]" />
        <span className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 bg-white text-gray-800 text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-gray-100">
          Call: {companyInfo.phone}
        </span>
      </a>

      {/* WhatsApp Button - Below Phone */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 flex items-center justify-center hover:scale-110 transition-transform duration-300 group relative pulse-ring"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={24} />
        <span className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 bg-white text-gray-800 text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-gray-100">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
