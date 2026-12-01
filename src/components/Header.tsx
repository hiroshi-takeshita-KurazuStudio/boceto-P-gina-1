import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'casos', label: 'Casos' },
  { id: 'talento', label: 'Talento' },
  { id: 'contacto', label: 'Contacto' },
];

export function Header({ onNavigateSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#2B3033]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          className="text-xl md:text-2xl font-semibold tracking-[0.22em] text-[#FBF9F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BDA893]"
        >
          ORÉ
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-xs tracking-[0.14em] uppercase font-medium text-[#FBF9F6]/80 hover:text-[#FBF9F6] transition-colors whitespace-nowrap shrink-0 py-2 border-b border-transparent hover:border-[#BDA893] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BDA893]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contacto')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FBF9F6] text-[#23272A] text-xs font-semibold tracking-wide hover:bg-[#BDA893] hover:text-[#23272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDA893]"
          >
            Agendar valoración
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FBF9F6] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDA893]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#2B3033] px-6 py-5">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="py-3 text-sm tracking-wide text-[#FBF9F6]/90 hover:text-[#BDA893] border-b border-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contacto')}
              className="mt-4 w-full py-3 px-5 rounded-full bg-[#FBF9F6] text-[#23272A] text-sm font-semibold hover:bg-[#BDA893] transition-colors cursor-pointer"
            >
              Agendar valoración
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
