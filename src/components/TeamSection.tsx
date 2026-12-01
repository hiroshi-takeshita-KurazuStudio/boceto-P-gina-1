import { useState } from 'react';
import { CLINIC_IMAGES, FOUNDERS, TEAM_MEMBERS, TeamMember } from '../data/clinicData';

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="rounded-2xl bg-[#23272A]/80 border border-white/10 p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          {member.photo && !imgErr ? (
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/15 bg-[#2B3033] shrink-0">
              <img
                src={member.photo}
                alt={`${member.name} · ${member.role}`}
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full h-full object-cover object-top"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#343A3E] to-[#23272A] border border-white/15 flex items-center justify-center text-base font-semibold tracking-wider text-[#BDA893] shrink-0"
            >
              {member.initials}
            </div>
          )}
          <span className="text-xs font-medium text-white/40 tabular-nums">
            0{index + 1}
          </span>
        </div>

        <p className="text-[11px] tracking-[0.16em] uppercase text-[#BDA893] font-medium">
          {member.role}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-[#FBF9F6]">
          {member.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#FBF9F6]/75">
          {member.bio}
        </p>
      </div>
    </article>
  );
}

export function TeamSection() {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section id="talento" className="scroll-mt-20 bg-[#2B3033] text-[#FBF9F6] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Founders split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <figure className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#23272A] border border-white/10 min-h-[380px]">
            {!imgErr ? (
              <img
                src={CLINIC_IMAGES.foundersDuo}
                alt="Dra. Camila Mendoza y Dr. Sebastián Rojas, fundadores de Clínica ORÉ"
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <span className="text-sm font-semibold text-[#BDA893]">
                  Dra. Camila Mendoza &amp; Dr. Sebastián Rojas
                </span>
                <span className="mt-1 text-xs text-[#FBF9F6]/70">
                  Cofundadores · Clínica ORÉ
                </span>
              </div>
            )}
          </figure>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#BDA893] font-medium mb-4">
              <span className="w-7 h-px bg-[#BDA893]" aria-hidden="true" />
              <span>Nuestro talento</span>
            </div>
            <h2 className="text-3xl md:text-[2.5rem] leading-tight font-semibold tracking-tight text-[#FBF9F6] text-balance">
              Aquí atienden{' '}
              <em className="font-editorial-em text-[#BDA893] italic">quienes fundaron ORÉ</em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#FBF9F6]/80 max-w-2xl">
              La Dra. Camila Mendoza y el Dr. Sebastián Rojas fundaron ORÉ después de años
              asesorando y colaborando con clínicas en Europa y América Latina. Ella atiende
              ortodoncia y ortopedia maxilofacial; él, implantología oral.
            </p>

            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-8">
              {FOUNDERS.map((founder) => (
                <article key={founder.id}>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#BDA893] font-medium">
                    {founder.role}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#FBF9F6]">
                    {founder.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FBF9F6]/75">
                    {founder.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* 8 specialists grid */}
        <div className="mt-20 pt-14 border-t border-white/10">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#BDA893] font-medium mb-8">
            <span className="w-7 h-px bg-[#BDA893]" aria-hidden="true" />
            <span>Las ocho personas que trabajan con ellos</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
