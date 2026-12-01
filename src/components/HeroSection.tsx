import { useState } from 'react';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { CLINIC_IMAGES, INVISALIGN_PROFILE_URL, WHATSAPP_URL } from '../data/clinicData';

interface HeroSectionProps {
  onScheduleClick: () => void;
  onScrollToServices: () => void;
}

export function HeroSection({ onScheduleClick, onScrollToServices }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="scroll-mt-20 relative bg-[#2B3033] text-[#FBF9F6] overflow-hidden md:min-h-[640px] lg:min-h-[760px] flex flex-col md:flex-row md:items-center"
    >
      {/* Mobile-only uncropped photographic stage */}
      <div className="md:hidden relative w-full aspect-[4/3] bg-[#23272A] overflow-hidden">
        {!imgError ? (
          <img
            src={CLINIC_IMAGES.foundersDuo}
            alt="Dra. Camila Mendoza y Dr. Sebastián Rojas en Clínica ORÉ Bogotá"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[50%_15%]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full bg-gradient-to-br from-[#2B3033] via-[#343A3E] to-[#1F2326]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2B3033] via-[#2B3033]/55 to-transparent"
        />
      </div>

      {/* Desktop & tablet full-bleed background photographic layer */}
      <div className="hidden md:block">
        {!imgError ? (
          <img
            src={CLINIC_IMAGES.heroFounders}
            alt="Dra. Camila Mendoza y Dr. Sebastián Rojas en Clínica ORÉ Bogotá"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#2B3033] via-[#343A3E] to-[#1F2326]"
          />
        )}

        {/* Measured contrast scrim for desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#23272A]/95 via-[#23272A]/82 to-[#23272A]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2B3033] to-transparent"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 lg:px-10 pt-4 pb-14 md:py-20 lg:py-24">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#BDA893] font-medium mb-6">
            <span className="w-7 h-px bg-[#BDA893]" aria-hidden="true" />
            <span>Odontología digital · Bogotá</span>
          </div>

          <h1 className="text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.06] font-semibold tracking-tight text-[#FBF9F6] text-balance">
            Sonrisas en{' '}
            <em className="font-editorial-em text-[#BDA893] not-italic italic">evolución</em>
          </h1>

          <p className="mt-6 text-base md:text-lg leading-relaxed text-[#FBF9F6]/85 max-w-lg">
            Ortodoncia invisible, implantes y diseño de sonrisa con un flujo de trabajo 100 % digital.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onScheduleClick}
              className="px-7 py-3.5 rounded-full bg-[#FBF9F6] text-[#23272A] text-sm font-semibold hover:bg-[#BDA893] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDA893]"
            >
              Agendar valoración
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FBF9F6]/30 text-[#FBF9F6] text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDA893]"
            >
              <MessageCircle className="w-4 h-4 text-[#BDA893]" aria-hidden="true" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>

          {/* Invisalign Emerald verification card */}
          <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 shrink-0 w-fit">
              <svg
                className="w-5 h-5 text-[#BDA893]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              <span className="text-xs tracking-[0.12em] uppercase font-semibold text-[#FBF9F6]">
                Invisalign · Emerald
              </span>
            </div>

            <div className="text-sm text-[#FBF9F6]/80 leading-snug">
              <p>Más de 600 casos de ortodoncia con categoría Emerald de Invisalign.</p>
              <a
                href={INVISALIGN_PROFILE_URL}
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#BDA893] hover:text-[#FBF9F6] transition-colors"
              >
                <span>Agendar valoración Emerald</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator button */}
      <button
        type="button"
        onClick={onScrollToServices}
        aria-label="Bajar a los servicios"
        className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-[#BDA893] hover:bg-white/10 hover:text-[#FBF9F6] transition-colors absolute bottom-7 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
      >
        <ArrowDown className="w-4 h-4" />
      </button>
    </section>
  );
}
