import { FaCheckCircle, FaBoxOpen, FaTruck } from 'react-icons/fa';

export default function PackingDispatch({ packing, dispatch }) {
  if (!packing && !dispatch) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            PACKING &amp; DISPATCH
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            How your material is packed and delivered.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* A. Packing */}
          {packing && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs flex flex-col">
              <div className="relative h-52 sm:h-56 w-full bg-primary overflow-hidden">
                <img
                  src={packing.image}
                  alt="Protected stainless steel sheet storage and bundling at Ladhani Metal Alloys"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 flex items-center gap-2 text-white">
                  <span className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                    <FaBoxOpen size={14} />
                  </span>
                  <span className="font-display font-bold text-base sm:text-lg">
                    A. Surface-Safe Packing
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1">
                <ul className="space-y-3">
                  {packing.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary leading-relaxed"
                    >
                      <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={13} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* B. Dispatch */}
          {dispatch && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs flex flex-col">
              <div className="relative h-52 sm:h-56 w-full bg-primary overflow-hidden">
                <img
                  src={dispatch.image}
                  alt="Overhead crane truck loading at Ladhani Metal Alloys Bilimora warehouse"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 flex items-center gap-2 text-white">
                  <span className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                    <FaTruck size={14} />
                  </span>
                  <span className="font-display font-bold text-base sm:text-lg">
                    B. Dispatch &amp; Documentation
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1">
                <ul className="space-y-3">
                  {dispatch.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary leading-relaxed"
                    >
                      <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={13} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
