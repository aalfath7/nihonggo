import Link from "next/link";
import { Card } from "@/components/ui/Card";

const lessons = [
  { id: "hiragana-1", title: "Hiragana: A sampai To", level: "Pemula", progress: 70, symbol: "あ" },
  { id: "hiragana-2", title: "Hiragana: Na sampai Ho", level: "Pemula", progress: 25, symbol: "い" },
  { id: "katakana-1", title: "Kenali Huruf Katakana", level: "Pemula", progress: 0, symbol: "ア" },
];

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <p className="text-sm font-bold text-[#ff5a67]">Ruang Belajar</p>
      <h1 className="mt-2 text-3xl font-extrabold">Pilih Pelajaran</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <Card key={lesson.id} className="p-6">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#fff1f2] text-3xl">{lesson.symbol}</div>
            <p className="mt-5 text-xs font-bold text-slate-400">{lesson.level}</p>
            <h2 className="mt-2 font-extrabold">{lesson.title}</h2>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-[#ff5a67]" style={{ width: `${lesson.progress}%` }} />
            </div>
            <Link href={`/lesson/${lesson.id}`} className="mt-5 inline-block text-sm font-bold text-[#ff5a67]">
              {lesson.progress ? "Lanjutkan" : "Mulai"} →
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
