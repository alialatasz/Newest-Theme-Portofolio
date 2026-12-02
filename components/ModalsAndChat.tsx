"use client";

import React, { useEffect, useRef } from "react";
import { CaseStudyDetail, ChatMessage, content, Lang } from "@/data/portfolio";
import { ProjectBlueprintPreview } from "./ProjectBlueprintPreview";
import { ResumeDocument } from "./ResumeDocument";

interface CaseStudyModalProps {
  study: CaseStudyDetail;
  lang: Lang;
  onClose: () => void;
  onRequestDemo: (title: string, msg: string) => void;
}

export function CaseStudyModal({ study, lang, onClose, onRequestDemo }: CaseStudyModalProps) {
  const ui = content[lang].modalUi;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={study.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-4 border-neo-border bg-neo-card text-neo-text shadow-brutal-pop p-6 sm:p-8 relative brutal-pop-in">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 border-2 border-black bg-[#dc2626] text-white px-3 py-1 font-mono text-xs font-black cursor-pointer hover:bg-black"
        >
          {ui.closeBtn}
        </button>

        <div>
          <span className="font-mono text-xs font-bold text-[#dc2626] uppercase">{study.category}</span>
          <h3 className="font-display font-black text-3xl sm:text-4xl uppercase mt-1 mb-1">{study.title}</h3>
          <p className="font-mono text-xs font-bold opacity-80 mb-4">{study.subtitle}</p>

          <div className="flex flex-wrap gap-2 font-mono text-[11px] mb-5">
            <span className="border border-neo-border px-2 py-0.5 font-bold">
              {ui.rolePrefix}: {study.role}
            </span>
            <span className="border border-neo-border px-2 py-0.5 font-bold">
              {ui.contextPrefix}: {study.context}
            </span>
          </div>

          <div className="mb-6">
            <span className="font-mono text-[10px] font-black uppercase block mb-2 opacity-75">
              {study.screenshots?.length ? ui.screenshotLabel : ui.previewLabel}
            </span>
            <ProjectBlueprintPreview id={study.id} screenshots={study.screenshots} />
          </div>

          <div className="grid grid-cols-3 gap-3 mb-2 font-mono">
            {study.metrics.map((m) => (
              <div key={m.label} className="border-2 border-neo-border bg-neo-bg p-3 text-center">
                <span className="text-[10px] opacity-70 block">{m.label}</span>
                <span className="text-xs sm:text-sm font-black">{m.value}</span>
              </div>
            ))}
          </div>
          <p className="font-mono text-[10px] opacity-70 mb-6">
            * {ui.benchmarkPrefix} {study.benchmarkNote}
          </p>

          <div className="mb-6">
            <span className="font-mono text-xs font-black uppercase block mb-2">{ui.stackLabel}</span>
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {study.stack.map((s) => (
                <span key={s} className="border border-neo-border px-2 py-0.5">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6 border-2 border-neo-border bg-neo-bg p-4">
            <span className="font-mono text-xs font-black uppercase block mb-2">{ui.deliverablesLabel}</span>
            <ul className="space-y-1 font-mono text-xs">
              {study.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-black text-[#15803d]">[+]</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 mb-6 text-xs sm:text-sm">
            <div className="border-2 border-neo-border p-4">
              <strong className="font-mono text-xs uppercase block text-[#dc2626] mb-1">{ui.problemLabel}</strong>
              <p className="opacity-90">{study.problem}</p>
            </div>
            <div className="border-2 border-neo-border p-4">
              <strong className="font-mono text-xs uppercase block text-[#15803d] mb-1">{ui.solutionLabel}</strong>
              <p className="opacity-90">{study.solution}</p>
            </div>
          </div>

          <div className="border-2 border-neo-border p-4 font-mono text-xs mb-6 bg-[#090e0b] text-[#86efac]">
            <span className="opacity-70 block text-[10px] uppercase mb-1">{ui.flowLabel}</span>
            <code>{study.architecture}</code>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal flex-1 border-2 border-neo-border bg-[#22c55e] text-black p-3 font-display font-black text-xs uppercase text-center"
              >
                {ui.liveDemoBtn}
              </a>
            )}
            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal flex-1 border-2 border-neo-border bg-neo-card p-3 font-display font-black text-xs uppercase text-center"
              >
                {ui.repoBtn}
              </a>
            )}
            <button
              type="button"
              onClick={() => onRequestDemo(study.title, study.demoCta)}
              className="btn-brutal flex-1 border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm p-3 font-display font-black text-xs uppercase cursor-pointer"
            >
              {ui.requestDemoBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ResumeModalProps {
  lang: Lang;
  onClose: () => void;
  onPrint: () => void;
}

export function ResumeModal({ lang, onClose, onPrint }: ResumeModalProps) {
  const t = content[lang].resume;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-4 border-neo-border bg-neo-card text-neo-text shadow-brutal-pop p-6 sm:p-8 relative font-mono text-xs brutal-pop-in">
        <div className="flex justify-between items-center pb-4 mb-4 border-b-2 border-neo-border">
          <h3 className="font-display font-black text-lg sm:text-xl uppercase">{t.title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="border-2 border-black bg-[#dc2626] text-white px-2.5 py-0.5 font-mono text-xs font-black cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>

        <ResumeDocument resume={t} borderColor="var(--border-color)" />

        <div className="border-t border-neo-border pt-4 mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onPrint}
            className="btn-brutal border-2 border-neo-border bg-neo-pop text-neo-black px-4 py-2 font-black uppercase cursor-pointer"
          >
            {t.printBtn}
          </button>
          <a
            href="https://www.linkedin.com/in/ali-alatas-a782a4338/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brutal border-2 border-neo-border bg-neo-card px-4 py-2 font-black uppercase text-center"
          >
            {t.linkedinBtn}
          </a>
        </div>
      </div>
    </div>
  );
}

interface ChatWidgetProps {
  lang: Lang;
  chatOpen: boolean;
  unreadBadge: boolean;
  chatInput: string;
  isTyping: boolean;
  messages: ChatMessage[];
  onOpen: () => void;
  onClose: () => void;
  onInputChange: (val: string) => void;
  onSend: (overrideQuery?: string) => void;
}

export function ChatWidget({
  lang,
  chatOpen,
  unreadBadge,
  chatInput,
  isTyping,
  messages,
  onOpen,
  onClose,
  onInputChange,
  onSend,
}: ChatWidgetProps) {
  const t = content[lang].chat;
  const askLabel = content[lang].nav.askAi;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatOpen && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isTyping, chatOpen]);

  return (
    <div className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {!chatOpen && (
        <button
          type="button"
          onClick={onOpen}
          className="btn-brutal border-3 border-neo-border bg-neo-pop text-neo-black shadow-brutal px-4 py-3 font-display font-black text-sm uppercase flex items-center gap-2.5 cursor-pointer relative"
          aria-label={askLabel}
        >
          <span className="w-2.5 h-2.5 bg-[#dc2626] border border-black inline-block animate-ping" />
          <span>[ {askLabel} ]</span>
          {unreadBadge && (
            <span className="absolute -top-3 -right-2 bg-[#dc2626] text-white border-2 border-black font-mono text-[10px] font-bold px-1.5 py-0.5 shadow-[2px_2px_0px_0px_#000]">
              NEW!
            </span>
          )}
        </button>
      )}

      {chatOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.title}
          className="w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[82vh] border-3 border-neo-border bg-neo-card text-neo-text shadow-[10px_10px_0px_0px_var(--border-color)] flex flex-col overflow-hidden brutal-pop-in"
        >
          <div className="border-b-3 border-neo-border bg-[#121212] text-[#fde047] p-3 flex items-center justify-between font-mono text-xs font-bold">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#ef4444] border border-white inline-block" />
              <span className="w-2.5 h-2.5 bg-[#fde047] border border-white inline-block" />
              <span className="w-2.5 h-2.5 bg-[#86efac] border border-white inline-block" />
              <span className="ml-2 uppercase tracking-wider">{t.title}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#dc2626] text-white px-2 py-0.5 border border-white hover:bg-white hover:text-black font-bold cursor-pointer"
            >
              [ X ]
            </button>
          </div>

          <div className="border-b-2 border-neo-border bg-neo-pop text-neo-black p-2 font-mono text-[10px] font-bold flex items-center justify-between">
            <span>[ {t.status} ]</span>
            <span className="bg-black text-white px-1 font-bold">UNNES &apos;24</span>
          </div>

          <div ref={containerRef} className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs bg-neo-bg">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] p-3.5 border-2 border-neo-border shadow-brutal-sm font-medium leading-relaxed whitespace-pre-line ${
                    msg.sender === "user" ? "bg-neo-pop text-neo-black" : "bg-neo-card"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="font-mono text-[9px] opacity-65 mt-1">{msg.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="border-2 border-neo-border bg-neo-card p-2 font-mono text-xs font-bold w-28">
                <span>{t.typing}</span>
              </div>
            )}
          </div>

          <div className="p-2 border-t-2 border-neo-border bg-neo-card flex gap-1.5 overflow-x-auto">
            {t.chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onSend(chip.query)}
                disabled={isTyping}
                className="whitespace-nowrap border border-neo-border px-2 py-1 font-mono text-[10px] font-bold cursor-pointer hover:underline disabled:opacity-50"
              >
                [ {chip.label} ]
              </button>
            ))}
          </div>

          <div className="p-3 border-t-2 border-neo-border bg-neo-card flex items-center gap-2">
            <input
              type="text"
              maxLength={240}
              value={chatInput}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSend();
              }}
              placeholder={t.placeholder}
              className="flex-1 border-2 border-neo-border bg-neo-bg p-2 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
              aria-label={t.placeholder}
            />
            <button
              type="button"
              onClick={() => onSend()}
              disabled={!chatInput.trim() || isTyping}
              className="border-2 border-neo-border bg-neo-border text-neo-bg px-3.5 py-2 font-mono text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              {t.send}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
