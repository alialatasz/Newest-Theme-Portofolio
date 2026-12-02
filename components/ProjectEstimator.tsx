"use client";

import { useRef, useState } from "react";
import { content, estimatorData, Lang } from "@/data/portfolio";
import { BrutalCard } from "./BrutalPrimitives";

interface ProjectEstimatorProps {
  lang: Lang;
  onActionClick: () => void;
}

function formatMoneyRange(minIdr: number, maxIdr: number, minUsd: number, maxUsd: number, lang: Lang): string {
  if (lang === "Id") {
    const fmt = (n: number) => `Rp ${(n / 1000000).toFixed(1).replace(".0", "")} Jt`;
    return `${fmt(minIdr)} - ${fmt(maxIdr)}`;
  }
  return `$${minUsd} - $${maxUsd}`;
}

export function ProjectEstimator({ lang, onActionClick }: ProjectEstimatorProps) {
  const t = content[lang].calculator;
  const est = estimatorData[lang];

  const [selectedDiscipline, setSelectedDiscipline] = useState<number>(0);
  const [selectedTimeline, setSelectedTimeline] = useState<number>(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [projectNotes, setProjectNotes] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const lastDispatchRef = useRef<number>(0);

  const discipline = est.disciplines[selectedDiscipline];
  const timeline = est.timelines[selectedTimeline];
  const activeAddons = est.addons.filter((a) => selectedAddons.includes(a.id));

  const addonIdr = activeAddons.reduce((sum, a) => sum + a.addIdr, 0);
  const addonUsd = activeAddons.reduce((sum, a) => sum + a.addUsd, 0);

  const totalMinIdr = Math.round((discipline.baseMinIdr + addonIdr) * timeline.multiplier);
  const totalMaxIdr = Math.round((discipline.baseMaxIdr + addonIdr) * timeline.multiplier);
  const totalMinUsd = Math.round((discipline.baseMinUsd + addonUsd) * timeline.multiplier);
  const totalMaxUsd = Math.round((discipline.baseMaxUsd + addonUsd) * timeline.multiplier);

  const estimatedRange = formatMoneyRange(totalMinIdr, totalMaxIdr, totalMinUsd, totalMaxUsd, lang);
  const deliverablesList = [...discipline.deliverables, ...activeAddons.map((a) => a.label)];

  const toggleAddon = (id: string) => {
    onActionClick();
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const buildBriefText = (): string => {
    const cleanName = clientName.trim();
    const cleanEmail = clientEmail.trim();
    const cleanNotes = projectNotes.trim();

    if (lang === "Id") {
      return [
        `Halo Ali Alatas! Saya ${cleanName}${cleanEmail ? ` (${cleanEmail})` : ""}.`,
        "",
        `Ringkasan Proyek:`,
        `- Kategori: ${discipline.label}`,
        `- Target Waktu: ${timeline.label} (${discipline.duration})`,
        `- Estimasi Awal: ${estimatedRange}`,
        `- Deliverables: ${deliverablesList.join(", ")}`,
        cleanNotes ? `- Catatan: ${cleanNotes}` : "",
        "",
        "Bisakah kita jadwalkan diskusi teknis lebih lanjut? Terima kasih!",
      ]
        .filter(Boolean)
        .join("\n");
    }

    return [
      `Hello Ali Alatas! I am ${cleanName}${cleanEmail ? ` (${cleanEmail})` : ""}.`,
      "",
      "Project Scope Brief:",
      `- Discipline: ${discipline.label}`,
      `- Target Timeline: ${timeline.label} (${discipline.duration})`,
      `- Indicative Range: ${estimatedRange}`,
      `- Deliverables: ${deliverablesList.join(", ")}`,
      cleanNotes ? `- Notes: ${cleanNotes}` : "",
      "",
      "Could we schedule a technical kickoff call? Thank you!",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const validateAndThrottle = (): boolean => {
    onActionClick();
    if (!clientName.trim()) {
      setErrorMsg(t.errorName);
      nameInputRef.current?.focus();
      return false;
    }

    const now = Date.now();
    if (now - lastDispatchRef.current < 1500) {
      setErrorMsg(t.errorCooldown);
      return false;
    }

    setErrorMsg("");
    lastDispatchRef.current = now;
    return true;
  };

  const handleSendWa = () => {
    if (!validateAndThrottle()) return;
    window.open(
      `https://wa.me/6282322175894?text=${encodeURIComponent(buildBriefText())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendEmail = () => {
    if (!validateAndThrottle()) return;
    const subject =
      lang === "Id"
        ? `Inquiry Proyek: ${discipline.label} - ${clientName.trim()}`
        : `Project Inquiry: ${discipline.label} - ${clientName.trim()}`;
    window.location.href = `mailto:alialatas1214@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      buildBriefText()
    )}`;
  };

  const handleCopyBrief = () => {
    onActionClick();
    if (!clientName.trim()) {
      setErrorMsg(t.errorName);
      nameInputRef.current?.focus();
      return;
    }
    setErrorMsg("");
    navigator.clipboard?.writeText(buildBriefText());
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  return (
    <section id="estimator" className="pb-24 sm:pb-32">
      <BrutalCard elevation="lg" className="p-7 sm:p-12">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold uppercase opacity-70">{t.tag}</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight mt-1">{t.title}</h2>
          <p className="font-mono text-xs sm:text-sm font-bold opacity-85 mt-2 max-w-2xl">{t.desc}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs font-black uppercase block mb-3">{t.typeLabel}</span>
              <div className="grid grid-cols-1 gap-2.5">
                {est.disciplines.map((item, idx) => {
                  const active = selectedDiscipline === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onActionClick();
                        setSelectedDiscipline(idx);
                      }}
                      className={`border-2 border-neo-border p-3 font-mono text-xs font-bold text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active ? "bg-neo-pop text-neo-black shadow-brutal-sm" : "bg-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <span>[ {item.label} ]</span>
                      <span className="text-[10px] opacity-80 shrink-0">{item.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-black uppercase block mb-3">{t.timelineLabel}</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {est.timelines.map((item, idx) => {
                  const active = selectedTimeline === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onActionClick();
                        setSelectedTimeline(idx);
                      }}
                      className={`border-2 border-neo-border p-3 font-mono text-xs font-bold text-left transition-all cursor-pointer ${
                        active ? "bg-neo-pop text-neo-black shadow-brutal-sm" : "bg-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <span className="block">[ {item.label} ]</span>
                      <span className="text-[10px] opacity-75 block mt-1">{item.badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-black uppercase block mb-3">{t.addonLabel}</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {est.addons.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleAddon(addon.id)}
                      className={`border-2 border-neo-border p-3 font-mono text-[11px] font-bold text-left transition-all cursor-pointer ${
                        checked ? "bg-neo-lime text-neo-black shadow-brutal-sm" : "bg-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <span>
                        {checked ? "[x]" : "[ ]"} {addon.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <label htmlFor="estimator-name" className="font-mono text-xs font-black uppercase block">
                {t.detailsLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  id="estimator-name"
                  ref={nameInputRef}
                  type="text"
                  maxLength={80}
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder={t.namePlaceholder}
                  className="border-2 border-neo-border bg-neo-bg p-3 font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
                />
                <input
                  type="email"
                  maxLength={100}
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  aria-label={t.emailPlaceholder}
                  className="border-2 border-neo-border bg-neo-bg p-3 font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
                />
              </div>
              <textarea
                rows={2}
                maxLength={300}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder={t.notesPlaceholder}
                aria-label={t.notesPlaceholder}
                className="w-full border-2 border-neo-border bg-neo-bg p-3 font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
              />
              {errorMsg && (
                <div
                  role="alert"
                  className="border-2 border-black bg-[#dc2626] text-white px-3 py-2 font-mono text-xs font-bold"
                >
                  ! {errorMsg}
                </div>
              )}
            </div>
          </div>

          {/* Right Live Estimate Summary Box */}
          <div className="lg:col-span-5 border-3 border-neo-border bg-neo-bg shadow-brutal-md p-6 space-y-5">
            <div className="border-b-2 border-neo-border pb-3">
              <span className="bg-black text-white font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                LIVE SCOPE
              </span>
              <h3 className="font-display font-black text-lg uppercase mt-2">{t.summaryTitle}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="border-2 border-neo-border bg-neo-card p-3">
                <span className="text-[10px] opacity-70 block">{t.estRangeLabel}</span>
                <span className="text-sm sm:text-base font-black text-[#15803d]">{estimatedRange}</span>
              </div>
              <div className="border-2 border-neo-border bg-neo-card p-3">
                <span className="text-[10px] opacity-70 block">{t.estDurationLabel}</span>
                <span className="text-sm sm:text-base font-black">{discipline.duration}</span>
              </div>
            </div>

            <div>
              <span className="font-mono text-[10px] font-black uppercase block mb-2 opacity-75">{t.estScopeLabel}</span>
              <ul className="space-y-1.5 font-mono text-xs">
                {deliverablesList.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="font-black text-[#15803d]">[+]</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-mono text-[10px] opacity-70 leading-relaxed">{t.estDisclaimer}</p>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleSendWa}
                className="btn-brutal w-full border-2 border-neo-border bg-[#22c55e] text-black shadow-brutal-sm px-5 py-3 font-display font-black text-xs uppercase cursor-pointer"
              >
                {t.btnWa}
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="btn-brutal border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm px-3 py-2.5 font-mono text-xs font-black uppercase cursor-pointer"
                >
                  {t.btnEmail}
                </button>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className={`btn-brutal border-2 border-neo-border shadow-brutal-sm px-3 py-2.5 font-mono text-xs font-black uppercase cursor-pointer ${
                    copiedBrief ? "bg-neo-lime text-neo-black" : "bg-neo-card"
                  }`}
                >
                  {copiedBrief ? t.copiedBrief : t.btnCopy}
                </button>
              </div>
            </div>
          </div>
        </div>
      </BrutalCard>
    </section>
  );
}
