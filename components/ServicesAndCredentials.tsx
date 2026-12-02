import { content, Lang } from "@/data/portfolio";
import { BrutalCard, BrutalSectionHeader } from "./BrutalPrimitives";

export function ServicesSection({ lang }: { lang: Lang }) {
  const t = content[lang].services;

  return (
    <section id="services" className="pb-24 sm:pb-32">
      <BrutalSectionHeader tag={t.tag} title={t.title} badge={t.badge} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <BrutalCard className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-neo-border">
              <span className="bg-neo-cyan text-neo-black border-2 border-black font-display font-black text-xs uppercase px-2.5 py-1">
                {t.col1Badge}
              </span>
              <span className="font-mono text-xs font-bold">{t.col1Count}</span>
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase mb-6">{t.col1Title}</h3>
            <ul className="space-y-3 font-mono text-sm font-bold">
              {t.col1Items.map((item) => (
                <li
                  key={item.name}
                  className="border-2 border-neo-border p-3 hover:translate-x-1.5 transition-transform flex items-center justify-between gap-2"
                >
                  <span>{item.name}</span>
                  <span className="text-xs bg-[#dc2626] text-white px-1.5 py-0.5 shrink-0">{item.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </BrutalCard>

        <BrutalCard className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-neo-border">
              <span className="bg-neo-pink text-neo-black border-2 border-black font-display font-black text-xs uppercase px-2.5 py-1">
                {t.col2Badge}
              </span>
              <span className="font-mono text-xs font-bold">{t.col2Count}</span>
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase mb-6">{t.col2Title}</h3>
            <ul className="space-y-3 font-mono text-sm font-bold">
              {t.col2Items.map((item) => (
                <li
                  key={item.name}
                  className="border-2 border-neo-border p-3 hover:translate-x-1.5 transition-transform flex items-center justify-between gap-2"
                >
                  <span>{item.name}</span>
                  <span className="text-xs bg-neo-purple text-neo-black px-1.5 py-0.5 shrink-0">{item.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </BrutalCard>
      </div>
    </section>
  );
}

export function CredentialsSection({ lang }: { lang: Lang }) {
  const t = content[lang].credentials;

  return (
    <section id="credentials" className="pb-24 sm:pb-32">
      <BrutalSectionHeader tag={t.tag} title={t.title} badge={t.badge} badgeColor="#86efac" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BrutalCard className="p-6 flex flex-col gap-4">
          <span className="bg-neo-yellow text-neo-black border-2 border-black font-mono text-xs font-black px-2.5 py-1 self-start">
            01 // {t.eduTitle}
          </span>
          {t.eduList.map((edu) => (
            <div key={edu.inst} className="border-2 border-neo-border p-4 space-y-1">
              <div className="font-mono text-[10px] font-bold text-[#dc2626] uppercase">{edu.period}</div>
              <h3 className="font-display font-black text-base uppercase">{edu.inst}</h3>
              <div className="font-mono text-xs font-bold opacity-85">{edu.role}</div>
              <p className="text-xs opacity-80 leading-relaxed pt-1">{edu.detail}</p>
            </div>
          ))}
        </BrutalCard>

        <BrutalCard className="p-6 flex flex-col gap-4">
          <span className="bg-neo-cyan text-neo-black border-2 border-black font-mono text-xs font-black px-2.5 py-1 self-start">
            02 // {t.certTitle}
          </span>
          {t.certList.map((cert) => (
            <div key={cert.name} className="border-2 border-neo-border p-4 space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase opacity-75">{cert.issuer}</div>
              <h3 className="font-display font-black text-sm uppercase">{cert.name}</h3>
              <p className="font-mono text-[11px] opacity-85">{cert.meta}</p>
            </div>
          ))}
        </BrutalCard>

        <BrutalCard className="p-6 flex flex-col gap-4">
          <span className="bg-neo-rose text-neo-black border-2 border-black font-mono text-xs font-black px-2.5 py-1 self-start">
            03 // {t.orgTitle}
          </span>
          {t.orgList.map((org) => (
            <div key={org.org} className="border-2 border-neo-border p-4 space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase opacity-75">{org.period}</div>
              <h3 className="font-display font-black text-sm uppercase">{org.org}</h3>
              <p className="font-mono text-xs opacity-85">{org.role}</p>
            </div>
          ))}
        </BrutalCard>
      </div>
    </section>
  );
}
