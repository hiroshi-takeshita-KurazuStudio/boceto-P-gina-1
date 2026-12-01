import { useState } from 'react';
import { COMPARISON_CASES, ComparisonCase } from '../data/clinicData';

function BeforeAfterCard({ item, index }: { item: ComparisonCase; index: number }) {
  const [split, setSplit] = useState(50);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);

  return (
    <figure className="bg-white rounded-2xl border border-[#23272A]/10 overflow-hidden">
      <div className="relative aspect-[4/3] w-full bg-[#2B3033] select-none overflow-hidden">
        {/* After image (base layer) */}
        {!afterErr ? (
          <img
            src={item.afterImage}
            alt={item.afterAlt}
            referrerPolicy="no-referrer"
            onError={() => setAfterErr(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#2B3033] text-[#BDA893] text-sm">
            Después · {item.title}
          </div>
        )}

        {/* Before image (clipped layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {!beforeErr ? (
            <img
              src={item.beforeImage}
              alt={item.beforeAlt}
              referrerPolicy="no-referrer"
              onError={() => setBeforeErr(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#3B4044] text-[#FBF9F6] text-sm">
              Antes · {item.title}
            </div>
          )}
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-[#23272A]/80 text-[#FBF9F6] text-[11px] font-semibold tracking-[0.14em] uppercase">
          Antes
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-[#23272A]/80 text-[#BDA893] text-[11px] font-semibold tracking-[0.14em] uppercase">
          Después
        </span>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#23272A] shadow-md flex items-center justify-center text-xs font-bold">
            ◀▶
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={`Comparar antes y después del caso ${index + 1}`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 m-0"
        />
      </div>

      <figcaption className="px-6 py-4 flex items-center justify-between gap-4 border-t border-[#23272A]/10">
        <div>
          <strong className="block text-base font-semibold text-[#23272A]">{item.title}</strong>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#5A5E61]">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.duration}</span>
          </div>
        </div>
        <span className="text-xs font-medium text-[#7D6752] tabular-nums whitespace-nowrap">
          {split}% / {100 - split}%
        </span>
      </figcaption>
    </figure>
  );
}

export function BeforeAfterSection() {
  return (
    <section id="casos" className="scroll-mt-20 bg-[#F2EDE7] text-[#23272A] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
            <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
            <span>Casos reales</span>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#23272A] text-balance">
            Antes y después,{' '}
            <em className="font-editorial-em text-[#7D6752] italic">sin retoques</em>
          </h2>
          <p className="mt-3 text-base text-[#5A5E61]">
            Arrastra el control para comparar. Son pacientes de la clínica, tratados con alineadores.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {COMPARISON_CASES.map((item, idx) => (
            <BeforeAfterCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
