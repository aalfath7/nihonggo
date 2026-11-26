import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ProgressCard } from "@/components/dashboard/ProgressCard";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Selamat datang kembali,</p>
          <h1 className="text-3xl font-extrabold">Haruka! 👋</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#fff5d9] px-4 py-2 text-sm font-bold">🔥 12 hari</span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ded8ff] font-bold">H</span>
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card className="overflow-hidden p-7">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-sm font-bold text-[#ff5a67]">Pelajaran berikutnya</p>
                <h2 className="mt-2 text-2xl font-extrabold">Hiragana Dasar</h2>
                <p className="mt-2 text-slate-500">Pelajari 10 huruf pertama dan cara membacanya.</p>
                <Link href="/lesson/hiragana-1" className="mt-5 inline-block rounded-xl bg-[#272a3d] px-5 py-3 text-sm font-bold text-white">
                  Lanjutkan Pelajaran →
                </Link>
              </div>
              <div className="hidden h-36 w-36 place-items-center rounded-full bg-[#fff1f2] text-7xl sm:grid">あ</div>
            </div>
          </Card>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-extrabold">Modul Pembelajaran</h2>
              <Link href="/learn" className="text-sm font-bold text-[#ff5a67]">Lihat semua</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["あ", "Hiragana", "45%", "bg-[#fff1f2]"],
                ["ア", "Katakana", "20%", "bg-[#eef4ff]"],
                ["単", "Kanji", "Mulai", "bg-[#edfaef]"],
              ].map(([symbol, title, progress, color]) => (
                <Card key={title} className="p-5">
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl ${color}`}>{symbol}</div>
                  <h3 className="mt-4 font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{progress} selesai</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <ProgressCard />
      </div>
    </div>
  );
}
