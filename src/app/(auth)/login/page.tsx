import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <form className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/50">
        <Link href="/" className="text-xl font-extrabold">あ Nihonggo Apps</Link>
        <h1 className="mt-8 text-3xl font-extrabold">Masuk</h1>
        <p className="mt-2 text-sm text-slate-500">Lanjutkan perjalanan belajarmu.</p>
        <label className="mt-7 block text-sm font-bold" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#ff5a67]" placeholder="nama@email.com" />
        <label className="mt-5 block text-sm font-bold" htmlFor="password">Kata sandi</label>
        <input id="password" name="password" type="password" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#ff5a67]" placeholder="••••••••" />
        <Button type="submit" className="mt-6 w-full">Masuk</Button>
        <p className="mt-5 text-center text-sm text-slate-500">Belum punya akun? <Link href="/register" className="font-bold text-[#ff5a67]">Daftar</Link></p>
      </form>
    </div>
  );
}
