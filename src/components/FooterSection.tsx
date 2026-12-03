import { useState } from 'react';
import { MessageCircle, Phone, Calendar, X } from 'lucide-react';
import { CLINIC_CONTACT, CLINIC_IMAGES, SOCIAL_LINKS, WHATSAPP_URL } from '../data/clinicData';

interface FooterSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectServiceForBooking: (bookingOptionId: string) => void;
}

export function FooterSection({
  onNavigateSection,
  onSelectServiceForBooking,
}: FooterSectionProps) {
  const [closingImgErr, setClosingImgErr] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactDrawerOpen, setContactDrawerOpen] = useState(false);

  return (
    <>
      {/* Closing architectural banner */}
      <section
        aria-label={`Ubicación en ${CLINIC_CONTACT.sectorShort}`}
        className="relative bg-[#2B3033] text-[#FBF9F6] min-h-[420px] flex items-center overflow-hidden"
      >
        {!closingImgErr ? (
          <img
            src={CLINIC_IMAGES.clinicPanoramic}
            alt="Vista desde los consultorios de Clínica ORÉ en Bogotá"
            referrerPolicy="no-referrer"
            onError={() => setClosingImgErr(true)}
            className="absolute inset-0 w-full h-full object-cover object-bottom"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[#2B3033]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#23272A]/95 via-[#23272A]/82 to-[#23272A]/45"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 lg:px-10 py-16 lg:py-20">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl leading-tight font-semibold tracking-tight text-[#FBF9F6] text-balance">
              Estamos en{' '}
              <em className="font-editorial-em text-[#BDA893] italic">{CLINIC_CONTACT.sectorShort}</em>
            </h2>
            <p className="mt-4 text-base text-[#FBF9F6]/80">
              Odontología general, ortodoncia invisible, implantes, diseño de sonrisa y periodoncia.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('contacto')}
                className="px-7 py-3.5 rounded-full bg-[#FBF9F6] text-[#23272A] text-sm font-semibold hover:bg-[#BDA893] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Agendar valoración
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-[#FBF9F6] text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#BDA893]" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#23272A] text-[#FBF9F6]/75 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="lg:col-span-4">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('inicio');
                }}
                className="inline-block text-2xl font-semibold tracking-[0.22em] text-[#FBF9F6]"
              >
                ORÉ
              </a>
              <p className="mt-4 text-sm leading-relaxed max-w-xs text-[#FBF9F6]/70">
                Odontología digital en Bogotá: ortodoncia invisible, implantes dentales y diseño de sonrisa.
              </p>
            </div>

            {/* Tratamientos */}
            <nav aria-label="Tratamientos" className="lg:col-span-2 space-y-2.5">
              <h2 className="text-xs tracking-[0.16em] uppercase font-semibold text-[#BDA893] mb-3">
                Tratamientos
              </h2>
              <button
                type="button"
                onClick={() => onSelectServiceForBooking('ortodoncia')}
                className="block text-sm hover:text-[#FBF9F6] transition-colors cursor-pointer text-left"
              >
                Ortodoncia invisible
              </button>
              <button
                type="button"
                onClick={() => onSelectServiceForBooking('implantes')}
                className="block text-sm hover:text-[#FBF9F6] transition-colors cursor-pointer text-left"
              >
                Implantes dentales
              </button>
              <button
                type="button"
                onClick={() => onSelectServiceForBooking('diseno')}
                className="block text-sm hover:text-[#FBF9F6] transition-colors cursor-pointer text-left"
              >
                Diseño de sonrisa
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('servicios')}
                className="block text-sm hover:text-[#FBF9F6] transition-colors cursor-pointer text-left"
              >
                Periodoncia
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('servicios')}
                className="block text-sm hover:text-[#FBF9F6] transition-colors cursor-pointer text-left"
              >
                Odontología general
              </button>
            </nav>

            {/* La clínica */}
            <nav aria-label="La clínica" className="lg:col-span-2 space-y-2.5">
              <h2 className="text-xs tracking-[0.16em] uppercase font-semibold text-[#BDA893] mb-3">
                La clínica
              </h2>
              {[
                { label: 'Inicio', id: 'inicio' },
                { label: 'Nuestro talento', id: 'talento' },
                { label: 'Instalaciones', id: 'clinica' },
                { label: 'Casos reales', id: 'casos' },
                { label: 'Contacto', id: 'contacto' },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(link.id);
                  }}
                  className="block text-sm hover:text-[#FBF9F6] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Dónde estamos */}
            <div className="lg:col-span-4 space-y-3 text-sm">
              <h2 className="text-xs tracking-[0.16em] uppercase font-semibold text-[#BDA893] mb-3">
                Dónde estamos
              </h2>
              <p className="leading-relaxed text-[#FBF9F6]/85">
                {CLINIC_CONTACT.streetAddress}
                <br />
                {CLINIC_CONTACT.buildingAndOffice}
                <br />
                Bogotá, Colombia
              </p>
              <p className="text-xs text-[#FBF9F6]/65 tabular-nums">
                Lunes a viernes, 8:00 a 18:00 · Sábados, 9:00 a 13:00
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold text-[#BDA893] hover:text-[#FBF9F6] tabular-nums"
              >
                {CLINIC_CONTACT.phoneDisplay}
              </a>

              <div className="pt-3">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#FBF9F6]/55 mb-2">
                  Síguenos
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={`${s.platform}-${s.handle}`}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#BDA893] transition-colors"
                    >
                      {s.platform} {s.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FBF9F6]/55">
            <span>© 2026 Clínica ORÉ · Bogotá, Colombia</span>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#FBF9F6] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Quick Contact Button + Drawer */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {contactDrawerOpen && (
          <div
            role="dialog"
            aria-label="Canales de contacto Clínica ORÉ"
            className="w-72 rounded-2xl bg-white border border-[#23272A]/15 shadow-xl p-5 text-[#23272A]"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold">Canales de contacto</p>
              <button
                type="button"
                aria-label="Cerrar canales de contacto"
                onClick={() => setContactDrawerOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-[#F2EDE7] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#F2EDE7] hover:bg-[#E7DFD4] transition-colors text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-[#7D6752]" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>
              <a
                href={CLINIC_CONTACT.phoneHref}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#FBF9F6] border border-[#23272A]/10 hover:border-[#7D6752] transition-colors text-xs font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#7D6752]" aria-hidden="true" />
                <span>Llamar al {CLINIC_CONTACT.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setContactDrawerOpen(false);
                  onNavigateSection('contacto');
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#2B3033] text-[#FBF9F6] hover:bg-[#7D6752] transition-colors text-xs font-semibold cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#BDA893]" aria-hidden="true" />
                <span>Agendar valoración online</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          aria-label="Abrir canales de contacto"
          aria-expanded={contactDrawerOpen}
          onClick={() => setContactDrawerOpen((prev) => !prev)}
          className="w-12 h-12 rounded-full bg-[#7D6752] text-white shadow-lg hover:bg-[#2B3033] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDA893]"
        >
          {contactDrawerOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </button>
      </div>

      {/* Privacy Policy Dialog */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-[#FBF9F6] text-[#23272A] max-w-lg w-full rounded-2xl border border-[#23272A]/15 p-6 md:p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#23272A]/10">
              <h3 id="privacy-title" className="text-lg font-semibold">
                Política de privacidad
              </h3>
              <button
                type="button"
                aria-label="Cerrar política de privacidad"
                onClick={() => setPrivacyOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-[#F2EDE7] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5A5E61]">
              <p>
                Clínica ORÉ trata los datos de contacto proporcionados en el formulario de
                valoración exclusivamente para coordinar citas clínicas, confirmar horarios y
                responder consultas odontológicas en Bogotá, Colombia.
              </p>
              <p>
                Puedes solicitar la actualización o eliminación de tus datos en cualquier momento
                escribiendo al WhatsApp de contacto {CLINIC_CONTACT.phoneDisplay} o presencialmente en{' '}
                {CLINIC_CONTACT.privacyAddress}.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 rounded-full bg-[#2B3033] text-[#FBF9F6] text-xs font-semibold hover:bg-[#7D6752] transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
