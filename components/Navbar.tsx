import React from "react";
import { content, Lang, themeConfig, ThemeId } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  theme: ThemeId;
  soundEnabled: boolean;
  menuOpen: boolean;
  onChangeTheme: (next: ThemeId) => void;
  onToggleSound: () => void;
  onSwitchLang: (next: Lang) => void;
  onOpenResume: () => void;
  onToggleMenu: () => void;
  onNavigate: () => void;
}

export function Navbar({
  lang,
  theme,
  soundEnabled,
  menuOpen,
  onChangeTheme,
  onToggleSound,
  onSwitchLang,
  onOpenResume,
  onToggleMenu,
  onNavigate,
}: NavbarProps) {
  const t = content[lang].nav;

  return (
    <>
      <header className="flex items-center justify-between pb-10 sm:pb-14 gap-3 flex-wrap">
        <a
          href="#"
          onClick={onNavigate}
          className="inline-flex items-center gap-2 border-3 border-neo-border bg-neo-card shadow-brutal px-4 py-2 font-display font-black text-base sm:text-xl tracking-tight transition-transform hover:-translate-y-0.5"
        >
          <span>ALI ALATAS</span>
          <span className="bg-[#dc2626] text-white text-xs px-1.5 py-0.5 font-mono border border-black">DEV</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* 4 Theme Color Pickers */}
          <div
            className="border-2 border-neo-border bg-neo-card shadow-brutal-sm p-1 flex items-center gap-1.5"
            title={t.themeHint}
          >
            {(["yellow", "cyber", "matrix", "coral"] as ThemeId[]).map((tid) => (
              <button
                key={tid}
                type="button"
                onClick={() => onChangeTheme(tid)}
                className={`w-4 h-4 border border-neo-border cursor-pointer transition-transform ${
                  theme === tid ? "scale-125 outline outline-2 outline-neo-border" : "opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: tid === "cyber" ? "#121212" : themeConfig[tid].pop }}
                aria-label={`${themeConfig[tid].label} Theme`}
              />
            ))}
          </div>

          {/* Audio SFX Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className={`border-2 border-neo-border shadow-brutal-sm px-2.5 py-1 font-mono text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              soundEnabled ? "bg-neo-pop text-neo-black" : "bg-neo-card"
            }`}
          >
            AUDIO: {soundEnabled ? "ON" : "OFF"}
          </button>

          {/* Instant Bilingual Toggle */}
          <div className="border-2 border-neo-border bg-neo-card shadow-brutal-sm p-1 flex items-center gap-1 font-mono text-[11px] sm:text-xs font-bold">
            {(["Id", "Eng"] as Lang[]).map((l, idx) => (
              <React.Fragment key={l}>
                {idx > 0 && <span className="opacity-40">/</span>}
                <button
                  type="button"
                  onClick={() => onSwitchLang(l)}
                  className={`px-2 py-0.5 transition-all cursor-pointer ${
                    lang === l
                      ? "bg-neo-pop text-neo-black font-black border border-neo-border"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* Resume Button (Desktop) */}
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden md:inline-flex items-center gap-1 border-2 border-neo-border bg-neo-card shadow-brutal-sm px-3 py-1 font-mono text-xs font-bold transition-all cursor-pointer hover:bg-neo-pop hover:text-neo-black"
          >
            <span>[ {t.cvBtn} ]</span>
          </button>

          {/* Directory Menu Toggle */}
          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="border-3 border-neo-border bg-neo-card shadow-brutal-sm px-3 sm:px-3.5 py-1 sm:py-1.5 font-display font-black text-xs sm:text-sm uppercase flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>{menuOpen ? `[ ${t.close} ]` : `[ ${t.menu} ]`}</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          aria-label="Quick navigation directory"
          className="border-3 border-neo-border bg-neo-pop text-neo-black shadow-brutal-md p-5 sm:p-6 mb-12 -mt-4 brutal-pop-in"
        >
          <div className="flex justify-between items-center pb-4 mb-4 border-b-2 border-black font-mono text-xs font-bold uppercase">
            <span>{t.dir}</span>
            <button type="button" onClick={onToggleMenu} className="hover:underline font-bold cursor-pointer">
              [ ESC ]
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 font-display font-black text-xs sm:text-sm">
            {t.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className="bg-white text-black p-3 border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:bg-black hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="bg-[#dc2626] text-white p-3 border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:bg-black hover:text-white transition-colors text-left cursor-pointer"
            >
              [ {t.cvBtn} ]
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
