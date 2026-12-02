import { content, Lang } from "@/data/portfolio";
import { BrutalCard } from "./BrutalPrimitives";

interface CtaSectionProps {
  lang: Lang;
  onOpenChat: () => void;
  onActionClick: () => void;
}

export function CtaSection({ lang, onOpenChat, onActionClick }: CtaSectionProps) {
  const t = content[lang].cta;

  return (
    <section id="contact" className="pb-24 sm:pb-32">
      <div className="border-4 border-neo-border bg-neo-pop text-neo-black p-8 sm:p-14 relative overflow-hidden shadow-[10px_10px_0px_0px_var(--border-color)]">
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-xl">
            <span className="bg-black text-white font-mono text-xs font-bold px-3 py-1 border border-black shadow-[2px_2px_0px_0px_#000] uppercase">
              [ {t.badge} ]
            </span>
            <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight mt-4 leading-none">
              {t.titleLine1} <br />
              {t.titleLine2}
            </h2>
            <p className="font-mono text-xs sm:text-sm font-bold opacity-90 mt-4">{t.desc}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="#estimator"
              onClick={onActionClick}
              className="btn-brutal bg-[#121212] text-white border-3 border-black px-6 py-5 font-display font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center shadow-[6px_6px_0px_0px_#000]"
            >
              {t.primaryBtn}
            </a>
            <button
              type="button"
              onClick={onOpenChat}
              className="btn-brutal bg-white text-black border-3 border-black px-5 py-5 font-mono font-black text-xs sm:text-sm uppercase flex items-center justify-center gap-2 cursor-pointer shadow-[6px_6px_0px_0px_#000]"
            >
              <span>{t.secondaryBtn}</span>
              <span className="bg-black text-white text-[10px] px-2 py-0.5">{t.btnBadge}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FooterSectionProps {
  lang: Lang;
  copiedPhone: boolean;
  copiedEmail: boolean;
  onCopy: (text: string, type: "phone" | "email") => void;
  onSwitchLang: (next: Lang) => void;
  onOpenResume: () => void;
  onRequestDemo: (title: string, msg: string) => void;
}

export function FooterSection({
  lang,
  copiedPhone,
  copiedEmail,
  onCopy,
  onSwitchLang,
  onOpenResume,
  onRequestDemo,
}: FooterSectionProps) {
  const t = content[lang].footer;

  return (
    <footer className="border-t-3 border-neo-border pt-12 pb-24 sm:pb-12">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-12 font-mono text-xs font-bold">
        <BrutalCard elevation="sm" className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase opacity-70 block mb-1">{t.col1}</span>
            <a
              href="https://wa.me/6282322175894"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-black hover:underline block"
            >
              +62 823 2217 5894
            </a>
          </div>
          <button
            type="button"
            onClick={() => onCopy("+6282322175894", "phone")}
            className={`mt-3 border border-neo-border px-2 py-1 text-[10px] font-mono font-bold self-start cursor-pointer ${
              copiedPhone ? "bg-neo-lime text-neo-black" : ""
            }`}
          >
            {copiedPhone ? t.copiedBtn : `[ ${t.copyBtn} ]`}
          </button>
        </BrutalCard>

        <BrutalCard elevation="sm" className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase opacity-70 block mb-1">{t.col2}</span>
            <a href="mailto:alialatas1214@gmail.com" className="text-sm font-black hover:underline block break-all">
              alialatas1214@gmail.com
            </a>
          </div>
          <button
            type="button"
            onClick={() => onCopy("alialatas1214@gmail.com", "email")}
            className={`mt-3 border border-neo-border px-2 py-1 text-[10px] font-mono font-bold self-start cursor-pointer ${
              copiedEmail ? "bg-neo-lime text-neo-black" : ""
            }`}
          >
            {copiedEmail ? t.copiedBtn : `[ ${t.copyBtn} ]`}
          </button>
        </BrutalCard>

        <BrutalCard elevation="sm" className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase opacity-70 block mb-1">{t.col3}</span>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-black pt-1">
              <a
                href="https://www.linkedin.com/in/ali-alatas-a782a4338/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LINKEDIN
              </a>
              <span>/</span>
              <a
                href="https://wa.me/6282322175894"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                WHATSAPP
              </a>
              <span>/</span>
              <button
                type="button"
                onClick={() =>
                  onRequestDemo(
                    "GitHub & Demo",
                    lang === "Id"
                      ? "Halo Ali, saya ingin meminta tautan repositori GitHub atau demo proyek Anda."
                      : "Hello Ali, I would like to request your GitHub repository or live project demo links."
                  )
                }
                className="hover:underline cursor-pointer text-left"
              >
                {t.requestRepo}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="mt-3 border border-neo-border px-2 py-1 text-[10px] font-mono font-bold self-start cursor-pointer"
          >
            [ ATS RESUME ]
          </button>
        </BrutalCard>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t-2 border-neo-border font-mono text-xs font-bold">
        <p className="text-center sm:text-left">{t.copy}</p>

        <div className="flex items-center gap-2">
          {(["Eng", "Id"] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => onSwitchLang(l)}
              className={`px-3 py-1 border-2 border-neo-border font-bold uppercase transition-all cursor-pointer ${
                lang === l ? "bg-neo-pop text-neo-black font-black" : "opacity-65 hover:opacity-100"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
