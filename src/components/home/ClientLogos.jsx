export default function ClientLogos() {
  const clients = [
    'Tata Group', 'Mahindra', 'L&T', 'Bajaj Auto', 'Hero MotoCorp',
    'Bharat Forge', 'Adani Group', 'Kirloskar', 'Greaves Cotton', 'Exide Industries',
    'Tata Group', 'Mahindra', 'L&T', 'Bajaj Auto', 'Hero MotoCorp',
    'Bharat Forge', 'Adani Group', 'Kirloskar', 'Greaves Cotton', 'Exide Industries',
  ];

  return (
    <section className="py-14 bg-bg border-y border-gray-200/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-6">
        <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-gray-400">
          Trusted by Leading Industries
        </p>
      </div>
      <div className="relative flex overflow-x-hidden">
        <div className="marquee-track">
          {clients.map((client, i) => (
            <div
              key={i}
              className="flex items-center justify-center mx-8 px-6 py-3 rounded-xl border border-gray-200/60 bg-white hover:border-accent/30 transition-colors duration-300 cursor-default flex-shrink-0 min-w-[160px]"
            >
              <span className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
