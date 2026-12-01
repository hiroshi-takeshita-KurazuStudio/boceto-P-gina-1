import { STATS } from '../data/clinicData';

export function StatsSection() {
  return (
    <section
      aria-label="La clínica en cifras"
      className="relative bg-[#2B3033] text-[#FBF9F6] py-20 lg:py-24 overflow-hidden border-t border-white/5"
    >
      {/* Subtle architectural curved hairlines matching reference */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M-100 120 Q 720 40 1540 140" stroke="#BDA893" strokeWidth="1" />
        <path d="M-100 220 Q 720 120 1540 240" stroke="#BDA893" strokeWidth="1" />
        <path d="M-100 320 Q 720 210 1540 340" stroke="#BDA893" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#BDA893] font-medium mb-4">
            <span className="w-7 h-px bg-[#BDA893]" aria-hidden="true" />
            <span>Quince años de ejercicio</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FBF9F6] text-balance">
            Lo que sostiene{' '}
            <em className="font-editorial-em text-[#BDA893] italic">cada tratamiento</em>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STATS.map((item) => (
            <div key={item.value} className="pt-6 border-t border-white/15">
              <p className="text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#FBF9F6] tabular-nums">
                {item.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#FBF9F6]/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
