import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <form className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/50">
        <Link href="/" className="text-xl font-extrabold">あ Nihonggo Apps</Link>
        <h1 className="mt-8 text-3xl font-extrabold">Buat Akun</h1>
        <p className="mt-2 text-sm text-slate-500">Mulai belajar bahasa Jepang hari ini.</p>
        <label className="mt-7 block text-sm font-bold" htmlFor="name">Nama</label>
        <input id="name" name="name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#ff5a67]" placeholder="Nama lengkap" />
        <label className="mt-5 block text-sm font-bold" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#ff5a67]" placeholder="nama@email.com" />
        <label className="mt-5 block text-sm font-bold" htmlFor="password">Kata sandi</label>
        <input id="password" name="password" type="password" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#ff5a67]" placeholder="Minimal 8 karakter" />
        <Button type="submit" className="mt-6 w-full">Daftar Sekarang</Button>
        <p className="mt-5 text-center text-sm text-slate-500">Sudah punya akun? <Link href="/login" className="font-bold text-[#ff5a67]">Masuk</Link></p>
      </form>
    </div>
  );
}
