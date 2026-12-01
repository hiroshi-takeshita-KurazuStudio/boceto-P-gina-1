import { Star } from 'lucide-react';
import { REVIEWS } from '../data/clinicData';

export function ReviewsSection() {
  return (
    <section className="bg-[#F2EDE7] text-[#23272A] py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7D6752] font-medium mb-4">
            <span className="w-7 h-px bg-[#7D6752]" aria-hidden="true" />
            <span>Opiniones</span>
          </div>
          <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#23272A] text-balance">
            Lo que dicen{' '}
            <em className="font-editorial-em text-[#7D6752] italic">nuestros pacientes</em>
          </h2>
          <p className="mt-3 text-base text-[#5A5E61]">
            Reseñas publicadas en Google por personas que pasaron por la clínica.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <li
              key={review.id}
              className="bg-[#FBF9F6] rounded-2xl border border-[#23272A]/10 p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div
                  role="img"
                  aria-label="5 de 5 estrellas"
                  className="flex items-center gap-1 text-[#7D6752]"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#23272A]">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#23272A]/10 flex items-center gap-2 text-xs text-[#5A5E61]">
                <span className="font-semibold text-[#23272A]">{review.author}</span>
                <span aria-hidden="true">·</span>
                <span>{review.source}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
