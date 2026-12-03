import { useState } from 'react';
import { CLINIC_IMAGES, CLINIC_SPACES, ClinicSpace } from '../data/clinicData';

function SpaceFallback({ kind }: { kind: ClinicSpace['kind'] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FBF9F6] to-[#E9E1D6] flex items-center justify-center p-6">
      {kind === 'reception' && (
        <svg viewBox="0 0 240 160" className="w-full h-full text-[#7D6752]" fill="none" aria-hidden="true">
          <rect x="24" y="20" width="192" height="120" rx="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M52 110h136v18H52z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
          <path d="M72 44h96" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
      {kind === 'lounge' && (
        <svg viewBox="0 0 240 160" className="w-full h-full text-[#7D6752]" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="184" height="112" rx="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M54 96c0-10 8-18 18-18h96c10 0 18 8 18 18v20H54V96z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )}
      {kind === 'operatory' && (
        <svg viewBox="0 0 240 160" className="w-full h-full text-[#7D6752]" fill="none" aria-hidden="true">
          <path d="M40 28h160v96H40z" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M74 114c22-14 44-16 74-8l22 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {kind === 'xray' && (
        <svg viewBox="0 0 240 160" className="w-full h-full text-[#7D6752]" fill="none" aria-hidden="true">
          <circle cx="120" cy="76" r="46" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M88 56h64v44c0 12-14 22-32 22s-32-10-32-22V56z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

function SpacePhoto({ space }: { space: ClinicSpace }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="aspect-[4/3] w-full rounded-xl bg-[#E9E1D6] border border-[#23272A]/10 overflow-hidden relative">
      {!imgErr ? (
        <img
          src={space.image}
          alt={space.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <SpaceFallback kind={space.kind} />
      )}
    </div>
  );
}

export function ClinicSpacesSection() {
  const [bannerErr, setBannerErr] = useState(false);

  return (
    <>
      <section id="clinica" className="scroll-mt-20 bg-[#F2EDE7] text-[#23272A] py-20 lg:py-28 border-t border-[#23272A]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
              <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
              <span>La clínica</span>
            </div>
            <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#23272A] text-balance">
              La clínica{' '}
              <em className="font-editorial-em text-[#7D6752] italic">por dentro</em>
            </h2>
            <p className="mt-3 text-base text-[#5A5E61]">
              Tecnología de vanguardia y atención personalizada, con un flujo de trabajo 100 % digital de principio a fin.
            </p>
          </div>

          <ul
            aria-label="Recorrido por los espacios de la clínica"
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CLINIC_SPACES.map((space) => (
              <li
                key={space.id}
                className="group bg-[#FBF9F6] rounded-2xl border border-[#23272A]/10 p-4 flex flex-col transition-shadow duration-300 hover:shadow-md"
              >
                <SpacePhoto space={space} />
                <div className="px-1 pt-5 pb-1">
                  <p
                    aria-hidden="true"
                    className="text-xs font-semibold tracking-[0.16em] text-[#7D6752] tabular-nums"
                  >
                    {space.number}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#23272A]">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5E61]">
                    {space.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Panoramic tour banner */}
      <section
        aria-label="Recorrido por la clínica"
        className="relative bg-[#2B3033] text-[#FBF9F6] min-h-[420px] lg:min-h-[500px] flex items-center overflow-hidden"
      >
        {!bannerErr ? (
          <img
            src={CLINIC_IMAGES.clinicPanoramic}
            alt="Consultorio digital de Clínica ORÉ con ventanal hacia la ciudad"
            referrerPolicy="no-referrer"
            onError={() => setBannerErr(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[#2B3033]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#23272A]/92 via-[#23272A]/70 to-[#23272A]/35"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-16">
          <div className="max-w-lg">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#BDA893] font-medium mb-4">
              <span className="w-7 h-px bg-[#BDA893]" aria-hidden="true" />
              <span>Recorrido</span>
            </div>
            <h2 className="text-3xl md:text-4xl leading-tight font-semibold tracking-tight text-[#FBF9F6] text-balance">
              Conoce la clínica{' '}
              <em className="font-editorial-em text-[#BDA893] italic">antes de venir</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FBF9F6]/80">
              Los consultorios, la sala de espera y las áreas de trabajo de la clínica.
            </p>
          </div>
        </div>
      </section>

      {/* Invisalign Emerald distinction band */}
      <section className="bg-[#2B3033] text-[#FBF9F6] py-10 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex items-center gap-4 shrink-0 pr-6 md:border-r border-white/15">
            <span className="text-xs tracking-[0.18em] uppercase font-semibold text-[#FBF9F6]">
              Invisalign
            </span>
            <span className="px-3 py-1 rounded border border-[#BDA893]/40 text-xs tracking-[0.18em] uppercase font-semibold text-[#BDA893]">
              Emerald
            </span>
          </div>
          <p className="text-sm md:text-base text-[#FBF9F6]/85 leading-relaxed">
            ORÉ cuenta con la categoría <strong className="text-[#BDA893] font-semibold">EMERALD</strong> de
            Invisalign, que avala la excelencia y la experiencia de nuestro equipo médico.
          </p>
        </div>
      </section>
    </>
  );
}
