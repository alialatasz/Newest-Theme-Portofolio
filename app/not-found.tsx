import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-12 font-sans">
      <div className="max-w-xl w-full border-4 border-neo-border bg-neo-card shadow-brutal-pop p-8 sm:p-10 space-y-6">
        <span className="inline-block bg-[#dc2626] text-white border-2 border-black font-mono text-xs font-black px-3 py-1">
          ERROR 404 // ROUTE NOT FOUND
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase leading-none">
          HALAMAN TIDAK DITEMUKAN.
        </h1>
        <p className="font-mono text-xs sm:text-sm font-bold opacity-85 leading-relaxed">
          Rute yang Anda tuju tidak tersedia. Gunakan navigasi di bawah ini untuk kembali ke portofolio utama Ali Alatas
          atau langsung menuju galeri proyek dan kalkulator kerja sama.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 font-mono text-xs font-black uppercase">
          <Link
            href="/"
            className="btn-brutal flex-1 border-2 border-neo-border bg-neo-pop text-neo-black shadow-brutal-sm px-4 py-3 text-center"
          >
            &lt;- KEMBALI KE BERANDA
          </Link>
          <Link
            href="/#projects"
            className="btn-brutal flex-1 border-2 border-neo-border bg-neo-card shadow-brutal-sm px-4 py-3 text-center"
          >
            LIHAT 3 PROYEK -&gt;
          </Link>
        </div>
      </div>
    </main>
  );
}
