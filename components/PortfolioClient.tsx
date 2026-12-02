"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  caseStudies,
  ChatMessage,
  content,
  generateAssistantReply,
  Lang,
  ProjectFilter,
  ProjectId,
  ThemeId,
} from "@/data/portfolio";
import { CliTerminal } from "./CliTerminal";
import { CtaSection, FooterSection } from "./CtaAndFooter";
import { HeroSection } from "./HeroSection";
import { CaseStudyModal, ChatWidget, ResumeModal } from "./ModalsAndChat";
import { Navbar } from "./Navbar";
import { ProjectEstimator } from "./ProjectEstimator";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeDocument } from "./ResumeDocument";
import { CredentialsSection, ServicesSection } from "./ServicesAndCredentials";

export function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("Id");
  const [theme, setTheme] = useState<ThemeId>("yellow");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");

  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectId | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);

  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [unreadBadge, setUnreadBadge] = useState<boolean>(true);
  const [chatInput, setChatInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 1, sender: "assistant", text: content.Id.chat.welcome, time: "Online" },
  ]);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const t = content[lang];

  useEffect(() => {
    document.body.className = `theme-${theme} font-sans antialiased bg-grid-pattern selection:bg-[#fde047] selection:text-black transition-colors duration-200`;
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (activeCaseStudy) setActiveCaseStudy(null);
      else if (resumeModalOpen) setResumeModalOpen(false);
      else if (menuOpen) setMenuOpen(false);
      else if (chatOpen) setChatOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCaseStudy, resumeModalOpen, menuOpen, chatOpen]);

  const playTactileClick = () => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(750, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.035);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } catch {
      // Ignore audio errors prior to user interaction
    }
  };

  const switchLanguage = (newLang: Lang) => {
    playTactileClick();
    setLang(newLang);
    if (chatMessages.length === 1 && chatMessages[0].sender === "assistant") {
      setChatMessages([{ id: 1, sender: "assistant", text: content[newLang].chat.welcome, time: "Online" }]);
    }
  };

  const handleCopy = (text: string, type: "phone" | "email") => {
    playTactileClick();
    navigator.clipboard?.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleDemoRequest = (title: string, msg: string) => {
    playTactileClick();
    window.open(
      `https://wa.me/6282322175894?text=${encodeURIComponent(msg || title)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleChatSend = (overrideQuery?: string) => {
    if (isTyping) return;
    playTactileClick();
    const query = (overrideQuery || chatInput).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!overrideQuery) setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAssistantReply(query, lang);
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "assistant",
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 350);
  };

  const activeStudyData = activeCaseStudy ? caseStudies[lang][activeCaseStudy] : null;

  return (
    <main className="relative min-h-screen font-sans overflow-x-hidden text-neo-text transition-colors duration-200">
      {/* Top Marquee Ticker Tape */}
      <div className="no-print border-b-3 border-neo-border bg-neo-pop text-neo-black py-2 overflow-hidden select-none font-mono text-xs font-bold tracking-wider uppercase">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-6">
          {[...t.ticker, ...t.ticker].map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              <span className="font-mono font-black">{"//"}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="no-print max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-10">
        <Navbar
          lang={lang}
          theme={theme}
          soundEnabled={soundEnabled}
          menuOpen={menuOpen}
          onChangeTheme={(next) => {
            playTactileClick();
            setTheme(next);
          }}
          onToggleSound={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            if (next) setTimeout(playTactileClick, 0);
          }}
          onSwitchLang={switchLanguage}
          onOpenResume={() => {
            playTactileClick();
            setMenuOpen(false);
            setResumeModalOpen(true);
          }}
          onToggleMenu={() => {
            playTactileClick();
            setMenuOpen((prev) => !prev);
          }}
          onNavigate={() => {
            playTactileClick();
            setMenuOpen(false);
          }}
        />

        <HeroSection
          lang={lang}
          onOpenResume={() => {
            playTactileClick();
            setResumeModalOpen(true);
          }}
          onActionClick={playTactileClick}
        />

        <CliTerminal lang={lang} onActionClick={playTactileClick} />

        <ServicesSection lang={lang} />

        <CredentialsSection lang={lang} />

        <ProjectsSection
          lang={lang}
          filter={projectFilter}
          onFilterChange={(next) => {
            playTactileClick();
            setProjectFilter(next);
          }}
          onSelectProject={(id) => {
            playTactileClick();
            setActiveCaseStudy(id);
          }}
        />

        <ProjectEstimator lang={lang} onActionClick={playTactileClick} />

        <CtaSection
          lang={lang}
          onOpenChat={() => {
            playTactileClick();
            setChatOpen(true);
            setUnreadBadge(false);
          }}
          onActionClick={playTactileClick}
        />

        <FooterSection
          lang={lang}
          copiedPhone={copiedPhone}
          copiedEmail={copiedEmail}
          onCopy={handleCopy}
          onSwitchLang={switchLanguage}
          onOpenResume={() => {
            playTactileClick();
            setResumeModalOpen(true);
          }}
          onRequestDemo={handleDemoRequest}
        />
      </div>

      {activeStudyData && (
        <CaseStudyModal
          study={activeStudyData}
          lang={lang}
          onClose={() => {
            playTactileClick();
            setActiveCaseStudy(null);
          }}
          onRequestDemo={handleDemoRequest}
        />
      )}

      {resumeModalOpen && (
        <ResumeModal
          lang={lang}
          onClose={() => {
            playTactileClick();
            setResumeModalOpen(false);
          }}
          onPrint={() => {
            playTactileClick();
            window.print();
          }}
        />
      )}

      <div className="print-only-sheet">
        <div className="pb-3 mb-4 border-b-2 border-black">
          <h2 className="font-black text-xl uppercase">{t.resume.title}</h2>
        </div>
        <ResumeDocument resume={t.resume} />
      </div>

      <ChatWidget
        lang={lang}
        chatOpen={chatOpen}
        unreadBadge={unreadBadge}
        chatInput={chatInput}
        isTyping={isTyping}
        messages={chatMessages}
        onOpen={() => {
          playTactileClick();
          setChatOpen(true);
          if (unreadBadge) setUnreadBadge(false);
        }}
        onClose={() => {
          playTactileClick();
          setChatOpen(false);
        }}
        onInputChange={setChatInput}
        onSend={handleChatSend}
      />
    </main>
  );
}
