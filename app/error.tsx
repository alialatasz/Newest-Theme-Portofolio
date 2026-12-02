"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio UI Error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-12 font-sans">
      <div className="max-w-lg w-full border-4 border-neo-border bg-neo-card shadow-brutal-pop p-8 space-y-5">
        <span className="inline-block bg-[#dc2626] text-white border-2 border-black font-mono text-xs font-black px-3 py-1">
          RUNTIME EXCEPTION // RECOVERY
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase">TERJADI KESALAHAN RENDERING</h1>
        <p className="font-mono text-xs opacity-85">
          Komponen mengalami gangguan tak terduga. Klik tombol di bawah untuk memuat ulang tampilan.
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-brutal border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm px-5 py-3 font-mono text-xs font-black uppercase cursor-pointer"
        >
          MUAT ULANG TAMPILAN
        </button>
      </div>
    </main>
  );
}
