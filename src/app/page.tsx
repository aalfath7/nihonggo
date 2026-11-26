import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-2xl text-center">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-[28px] bg-[#ff5a67] text-4xl shadow-lg shadow-red-100">
          あ
        </div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#ff5a67]">
          Nihonggo Apps
        </p>
        <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
          Belajar Jepang Jadi Lebih Seru
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-500">
          Pelajari huruf, kosakata, tata bahasa, dan percakapan melalui pelajaran singkat yang menyenangkan.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/dashboard" className="rounded-xl bg-[#ff5a67] px-6 py-3 font-bold text-white shadow-lg shadow-red-100">
            Mulai Belajar
          </Link>
          <Link href="/login" className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-bold">
            Masuk
          </Link>
        </div>
      </section>
    </main>
  );
}
