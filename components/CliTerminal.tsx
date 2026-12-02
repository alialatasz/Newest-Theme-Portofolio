"use client";

import React, { useEffect, useRef, useState } from "react";
import { content, Lang, TerminalLog } from "@/data/portfolio";

interface CliTerminalProps {
  lang: Lang;
  onActionClick: () => void;
}

const MAX_HISTORY_ENTRIES = 60;
const QUICK_COMMANDS = ["help", "skills", "projects", "certs", "education", "contact", "clear", "sudo hire ali"];

export function CliTerminal({ lang, onActionClick }: CliTerminalProps) {
  const t = content[lang].terminal;
  const [terminalInput, setTerminalInput] = useState<string>("");
  const [terminalHistory, setTerminalHistory] = useState<TerminalLog[]>([
    { type: "sys", text: t.boot1 },
    { type: "sys", text: t.boot2 },
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef<boolean>(false);

  // Sync boot message when switching language prior to any command execution
  useEffect(() => {
    if (!hasInteractedRef.current) {
      setTerminalHistory([
        { type: "sys", text: content[lang].terminal.boot1 },
        { type: "sys", text: content[lang].terminal.boot2 },
      ]);
    }
  }, [lang]);

  // Container-only auto-scroll after user interaction
  useEffect(() => {
    if (!hasInteractedRef.current || !containerRef.current) return;
    containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [terminalHistory]);

  const executeCommand = (rawCommand: string) => {
    onActionClick();
    hasInteractedRef.current = true;
    const trimmed = rawCommand.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    const nextHistory: TerminalLog[] = [...terminalHistory, { type: "user", text: `ali@unnes:~$ ${trimmed}` }];

    if (cmd === "help") {
      nextHistory.push({ type: "sys", text: t.helpOut });
    } else if (cmd === "skills") {
      nextHistory.push({ type: "out", text: t.skillsOut });
    } else if (cmd === "projects") {
      nextHistory.push({ type: "out", text: t.projectsOut });
    } else if (cmd === "certs" || cmd === "certificates") {
      nextHistory.push({ type: "out", text: t.certsOut });
    } else if (cmd === "education") {
      nextHistory.push({ type: "out", text: t.eduOut });
    } else if (cmd === "contact") {
      nextHistory.push({ type: "out", text: t.contactOut });
    } else if (cmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    } else if (cmd.includes("sudo hire ali") || cmd === "hire") {
      nextHistory.push({ type: "out", text: t.granted });
      setTimeout(() => {
        const waText =
          lang === "Id"
            ? "Halo Ali Alatas, saya tertarik untuk bekerja sama dengan Anda!"
            : "Hello Ali Alatas, I am interested in collaborating with you!";
        window.open(`https://wa.me/6282322175894?text=${encodeURIComponent(waText)}`, "_blank", "noopener,noreferrer");
      }, 650);
    } else {
      nextHistory.push({ type: "err", text: `[${cmd}] ${t.unknown}` });
    }

    setTerminalHistory(nextHistory.slice(-MAX_HISTORY_ENTRIES));
    setTerminalInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(terminalInput);
  };

  return (
    <section id="terminal" className="pb-24 sm:pb-32">
      <div className="border-3 border-neo-border shadow-brutal-lg overflow-hidden bg-[#0c0f0d]">
        <div className="p-3 border-b-2 border-neo-border bg-[#161c18] text-[#86efac] flex items-center justify-between font-mono text-xs font-bold gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#ef4444] border border-black inline-block" />
            <span className="w-2.5 h-2.5 bg-[#fde047] border border-black inline-block" />
            <span className="w-2.5 h-2.5 bg-[#86efac] border border-black inline-block" />
            <span className="ml-2 uppercase tracking-wide">{t.title}</span>
          </div>
          <span className="bg-[#86efac] text-black px-1.5 py-0.5 text-[10px] font-black">{t.badge}</span>
        </div>

        <div
          ref={containerRef}
          className="p-5 font-mono text-xs sm:text-sm space-y-3 min-h-[240px] max-h-[360px] overflow-y-auto text-[#86efac]"
        >
          <p className="opacity-80">{t.welcome}</p>
          {terminalHistory.map((item, idx) => (
            <div key={idx} className="whitespace-pre-wrap leading-relaxed">
              {item.type === "user" && <span className="text-[#fde047] font-bold">{item.text}</span>}
              {item.type === "sys" && <span className="text-neutral-300">{item.text}</span>}
              {item.type === "out" && <span className="text-white font-medium">{item.text}</span>}
              {item.type === "err" && <span className="text-[#fb7185] font-bold">{item.text}</span>}
            </div>
          ))}
        </div>

        <div className="px-3 py-2 border-t border-neutral-800 bg-[#101511] flex items-center gap-1.5 overflow-x-auto font-mono text-[10px]">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="whitespace-nowrap border border-[#86efac]/50 text-[#86efac] px-2 py-0.5 hover:bg-[#86efac] hover:text-black transition-colors cursor-pointer font-bold"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-3 border-t-2 border-neo-border bg-[#131814] flex items-center gap-2 font-mono text-xs sm:text-sm"
        >
          <span className="text-[#fde047] font-bold">ali@unnes:~$</span>
          <input
            type="text"
            maxLength={60}
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 bg-transparent text-[#86efac] font-mono px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86efac]"
            aria-label="Terminal command input"
          />
          <button
            type="submit"
            className="bg-[#86efac] text-black px-3 py-1 font-mono text-xs font-black uppercase hover:bg-white cursor-pointer"
          >
            ENTER
          </button>
        </form>
      </div>
    </section>
  );
}
