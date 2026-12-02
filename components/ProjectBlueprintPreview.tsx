import Image from "next/image";
import { ProjectId, ProjectScreenshot } from "@/data/portfolio";

interface ProjectBlueprintPreviewProps {
  id: ProjectId;
  compact?: boolean;
  screenshots?: ProjectScreenshot[];
}

/**
 * Renders real project screenshots when provided, or a coded architectural UI blueprint otherwise.
 */
export function ProjectBlueprintPreview({ id, compact = false, screenshots }: ProjectBlueprintPreviewProps) {
  const heightClass = compact ? "h-36" : "h-48";

  if (screenshots && screenshots.length > 0) {
    const shot = screenshots[0];
    return (
      <div className={`w-full ${heightClass} border-2 border-neo-border overflow-hidden relative bg-neutral-900`}>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={800}
          height={450}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-2 left-2 bg-neo-yellow text-neo-black border border-black px-2 py-0.5 font-mono text-[10px] font-bold">
          {shot.caption}
        </span>
      </div>
    );
  }

  if (id === "asmara") {
    return (
      <div
        className={`w-full ${heightClass} border-2 border-neo-border p-3 flex flex-col justify-between font-mono text-[10px] overflow-hidden bg-[#0f172a] text-[#f8fafc]`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-slate-700 pb-1.5">
          <span className="font-bold text-[#fde047]">[ ASMARA // ADMIN MATRIX ]</span>
          <span className="bg-[#22c55e] text-black px-1.5 font-black">RBAC: OK</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-1">
          <div className="border border-slate-600 p-1.5 bg-slate-800/80">
            <div className="text-[9px] text-slate-300">REKAP</div>
            <div className="font-black text-[#fde047]">10,482</div>
          </div>
          <div className="border border-slate-600 p-1.5 bg-slate-800/80">
            <div className="text-[9px] text-slate-300">LATENCY</div>
            <div className="font-black text-[#86efac]">&lt; 45ms</div>
          </div>
          <div className="border border-slate-600 p-1.5 bg-slate-800/80">
            <div className="text-[9px] text-slate-300">SYNC</div>
            <div className="font-black text-[#38bdf8]">LIVE</div>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-8 pt-1">
          {[42, 68, 54, 88, 76, 95, 84, 100].map((bar, idx) => (
            <div key={idx} className="flex-1 bg-[#fb7185] border border-black" style={{ height: `${bar}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (id === "sharendrop") {
    return (
      <div
        className={`w-full ${heightClass} border-2 border-neo-border p-3 flex flex-col justify-between font-mono text-[10px] overflow-hidden bg-[#082f49] text-[#e0f2fe]`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between border-b border-sky-700 pb-1.5">
          <span className="font-bold text-[#38bdf8]">[ P2P WEBRTC TUNNEL ]</span>
          <span className="bg-[#fde047] text-black px-1.5 font-black">LAN DIRECT</span>
        </div>
        <div className="flex items-center justify-between gap-2 my-2">
          <div className="border-2 border-[#38bdf8] bg-sky-950 px-2.5 py-2 text-center">
            <div className="font-black text-white">NODE A</div>
            <div className="text-[9px] text-sky-300">SENDER</div>
          </div>
          <div className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full h-1 bg-[#86efac]" />
            <span className="text-[9px] font-bold text-[#86efac]">CHUNKED E2E STREAM</span>
            <div className="w-full h-1 border-t border-dashed border-sky-400" />
          </div>
          <div className="border-2 border-[#86efac] bg-sky-950 px-2.5 py-2 text-center">
            <div className="font-black text-white">NODE B</div>
            <div className="text-[9px] text-emerald-300">RECEIVER</div>
          </div>
        </div>
        <div className="text-[9px] text-sky-300 flex justify-between">
          <span>SIGNALLING: WSS</span>
          <span>CLOUD STORAGE: 0B</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${heightClass} border-2 border-neo-border p-3 flex flex-col justify-between font-mono text-[10px] overflow-hidden relative bg-[#091911] text-[#dcfce7]`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-emerald-800 pb-1.5 z-10">
        <span className="font-bold text-[#86efac]">[ WEBGL 360 VIEWPORT ]</span>
        <span className="bg-[#c084fc] text-black px-1.5 font-black">60 FPS</span>
      </div>
      <div className="flex-1 flex items-center justify-center relative my-1">
        <svg viewBox="0 0 220 80" className="w-full h-full max-h-20">
          <ellipse cx="110" cy="40" rx="85" ry="30" fill="none" stroke="#86efac" strokeWidth="1.5" />
          <ellipse cx="110" cy="40" rx="45" ry="30" fill="none" stroke="#86efac" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="25" y1="40" x2="195" y2="40" stroke="#4ade80" strokeWidth="1" />
          <line x1="110" y1="10" x2="110" y2="70" stroke="#4ade80" strokeWidth="1" />
          <rect x="140" y="22" width="38" height="14" fill="#fde047" stroke="#000" strokeWidth="1.5" />
          <text x="159" y="32" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#000">
            SPOT 01
          </text>
          <circle cx="72" cy="44" r="5" fill="#fb7185" stroke="#fff" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="text-[9px] text-emerald-300 flex justify-between z-10">
        <span>THREE.JS // RAYCASTER</span>
        <span>FOV: 360 x 180 DEG</span>
      </div>
    </div>
  );
}
