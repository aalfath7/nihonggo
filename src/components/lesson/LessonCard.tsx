import Link from "next/link";
import type { Lesson } from "@/types";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5">
      <h2 className="font-extrabold">{lesson.title}</h2>
      <p className="mt-2 text-sm text-slate-500">{lesson.description}</p>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-[#ff5a67]" style={{ width: `${lesson.progressPercent}%` }} />
      </div>
      <Link href={`/lesson/${lesson.id}`} className="mt-4 inline-block text-sm font-bold text-[#ff5a67]">
        Buka pelajaran
      </Link>
    </article>
  );
}
