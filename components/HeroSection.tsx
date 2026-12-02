"use client";

import Image from "next/image";
import { useState } from "react";
import { content, HERO_PORTRAIT_FALLBACK, Lang } from "@/data/portfolio";
import { BrutalCard } from "./BrutalPrimitives";

interface HeroSectionProps {
  lang: Lang;
  onOpenResume: () => void;
  onActionClick: () => void;
}

export function HeroSection({ lang, onOpenResume, onActionClick }: HeroSectionProps) {
  const [imgSrc, setImgSrc] = useState<string>("/ali-alatas.jpg");
  const t = content[lang].hero;

  return (
    <section id="about" className="pb-20 sm:pb-28">
      <div className="mb-10 sm:mb-14">
        <div
          className="inline-block border-2 border-neo-border bg-neo-border text-neo-bg font-mono text-xs font-bold px-3 py-1 mb-4 rotate-[-1deg]"
          style={{ boxShadow: "2px 2px 0px 0px var(--accent-pop)" }}
        >
          {t.tag}
        </div>
        <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tight uppercase leading-[0.95]">
          {t.titleLine1} <br />
          <span className="px-3 py-0.5 border-3 border-neo-border bg-neo-pop text-neo-black shadow-brutal-md inline-block my-2 rotate-1">
            {t.titleBadge}
          </span>{" "}
          <br />
          {t.titleLine2}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <BrutalCard
            elevation="lg"
            className="p-4 sm:p-5 rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300 relative group"
          >
            <div className="absolute -top-4 -right-3 z-10 bg-[#dc2626] text-white border-2 border-black font-mono text-[11px] font-bold px-3 py-1 shadow-[2px_2px_0px_0px_#000] rotate-6">
              {t.stamp}
            </div>

            <div className="w-full h-[360px] sm:h-[420px] border-2 border-neo-border overflow-hidden bg-neutral-200 relative">
              <Image
                src={imgSrc}
                alt="Ali Alatas - Computer Engineering Student and Software Developer"
                width={768}
                height={1024}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                onError={() => {
                  if (imgSrc !== HERO_PORTRAIT_FALLBACK) {
                    setImgSrc(HERO_PORTRAIT_FALLBACK);
                  }
                }}
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300"
              />
              <div className="absolute bottom-2 left-2 bg-neo-yellow text-neo-black border-2 border-black px-2 py-0.5 font-mono text-[10px] font-bold">
                {t.figTag}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between font-mono text-xs font-bold">
              <span>{t.polaroidRole}</span>
              <span className="bg-neo-lime text-neo-black border border-black px-2 py-0.5">{t.polaroidLoc}</span>
            </div>
          </BrutalCard>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onOpenResume}
              className="btn-brutal flex-1 border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm p-3 font-mono text-xs font-black uppercase text-center cursor-pointer"
            >
              {t.cvAction}
            </button>
            <a
              href="#terminal"
              onClick={onActionClick}
              className="btn-brutal flex-1 border-2 border-neo-border bg-neo-card shadow-brutal-sm p-3 font-mono text-xs font-black uppercase text-center"
            >
              {t.terminalAction}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col space-y-6">
          <BrutalCard className="p-6 sm:p-8">
            <h2 className="font-display font-black text-xl sm:text-2xl uppercase mb-3 flex items-center gap-2">
              <span className="w-3 h-3 bg-[#dc2626] border border-neo-border inline-block" />
              {t.bioTitle1}
            </h2>
            <p className="text-sm sm:text-base font-medium leading-relaxed opacity-90">{t.bioDesc1}</p>
          </BrutalCard>

          <BrutalCard className="p-6 sm:p-8">
            <h2 className="font-display font-black text-xl sm:text-2xl uppercase mb-3 flex items-center gap-2">
              <span className="w-3 h-3 bg-neo-border inline-block" />
              {t.bioTitle2}
            </h2>
            <p className="text-sm sm:text-base font-medium leading-relaxed opacity-90">{t.bioDesc2}</p>
          </BrutalCard>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {t.chips.map((chip) => (
              <span
                key={chip}
                className="border-2 border-neo-border bg-neo-card shadow-brutal-sm px-3 py-1 font-mono text-xs font-bold"
              >
                [ {chip} ]
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
