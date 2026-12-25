import { useRef } from 'react';
import CountUp from 'react-countup';
import { useInView } from '@/hooks';
import { statistics } from '@/data/navigation';

export default function Statistics() {
  const [ref, isInView] = useInView({ threshold: 0.3, once: true });

  return (
    <section id="statistics" className="py-20 relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#0d2740] to-primary" />
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(204,20,20,0.45) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(204,20,20,0.45) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />
      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[80px]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[200px] h-[200px] rounded-full bg-accent/8 blur-[60px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {statistics.map((stat) => (
            <div
              key={stat.id}
              className="text-center group px-2"
            >
              <div className="inline-block mb-2">
                <span className="text-[clamp(1.75rem,6vw,3.5rem)] font-display font-bold text-white leading-none">
                  {isInView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      separator=","
                      useEasing
                    />
                  ) : '0'}
                </span>
                <span className="text-[clamp(1.75rem,6vw,3.5rem)] font-display font-bold text-accent leading-none">
                  {stat.suffix}
                </span>
              </div>
              <div className="text-white/70 text-xs sm:text-sm md:text-base tracking-wide mt-1">
                {stat.label}
              </div>
              <div className="mt-3 h-0.5 w-10 bg-accent/40 mx-auto group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
