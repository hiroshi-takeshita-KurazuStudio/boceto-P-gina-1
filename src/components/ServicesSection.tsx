import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (bookingOptionId: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section id="servicios" className="scroll-mt-20 bg-[#FBF9F6] text-[#23272A] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
            <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
            <span>Servicios</span>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#23272A] text-balance">
            Elige el tratamiento{' '}
            <em className="font-editorial-em text-[#7D6752] italic">que te interesa</em>
          </h2>
          <p className="mt-3 text-base text-[#5A5E61]">
            Toca una especialidad para ver qué incluye.
          </p>
        </div>

        {/* Interactive 5-specialty tablist */}
        <div
          role="tablist"
          aria-label="Especialidades"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {SERVICES.map((service) => {
            const isSelected = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => setActiveId(service.id)}
                className={`text-left px-5 py-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D6752] ${
                  isSelected
                    ? 'bg-white border-[#7D6752] shadow-sm'
                    : 'bg-[#F2EDE7]/65 border-[#23272A]/10 hover:bg-white hover:border-[#23272A]/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`block text-xs font-medium tabular-nums ${
                    isSelected ? 'text-[#7D6752]' : 'text-[#5A5E61]'
                  }`}
                >
                  {service.number}
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#23272A]">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active service detail panel */}
        <div
          role="tabpanel"
          id={`panel-${activeService.id}`}
          aria-labelledby={`tab-${activeService.id}`}
          className="mt-5 bg-white rounded-2xl border border-[#23272A]/10 p-7 md:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#7D6752] font-medium">
                <span className="w-5 h-px bg-[#7D6752]" aria-hidden="true" />
                <span>Servicio</span>
              </div>
              <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#23272A]">
                {activeService.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#5A5E61]">
                {activeService.lead}
              </p>
              <p className="mt-4 text-xs tracking-wide text-[#7D6752] font-medium">
                {activeService.specialist}
              </p>

              <button
                type="button"
                onClick={() => onSelectServiceForBooking(activeService.bookingOptionId)}
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B3033] text-[#FBF9F6] text-sm font-semibold hover:bg-[#7D6752] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B3033]"
              >
                <span>Agendar valoración</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                {activeService.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3.5 pb-5 border-b border-[#23272A]/10"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 w-6 h-6 rounded-full bg-[#F2EDE7] text-[#7D6752] flex items-center justify-center shrink-0"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#23272A] font-medium">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
