type LessonPageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function LessonPage({ params }: LessonPageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold text-[#ff5a67]">Pelajaran {id}</p>
      <h1 className="mt-3 text-3xl font-extrabold">Pengenalan Hiragana</h1>
      <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-10 shadow-sm">
        <p className="text-sm text-slate-400">Karakter</p>
        <div className="mt-3 text-8xl">あ</div>
        <p className="mt-5 text-2xl font-bold">A</p>
        <p className="mt-2 text-slate-500">Dibaca seperti &quot;a&quot; pada kata &quot;ayah&quot;</p>
        <button type="button" className="mt-8 rounded-xl bg-[#272a3d] px-6 py-3 font-bold text-white">
          Dengarkan
        </button>
      </div>
    </div>
  );
}
