import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Beranda", icon: "⌂" },
  { href: "/learn", label: "Belajar", icon: "あ" },
  { href: "/vocabulary", label: "Kosakata", icon: "語" },
  { href: "/profile", label: "Profil", icon: "◎" },
];

export function Sidebar() {
  return (
    <aside className="flex min-h-screen w-[240px] flex-col border-r border-slate-100 bg-white px-5 py-6 max-lg:hidden">
      <Link href="/dashboard" className="flex items-center gap-3 px-2 text-xl font-extrabold">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ff5a67] text-lg text-white">あ</span>
        Nihonggo Apps
      </Link>
      <nav className="mt-10 space-y-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-500 hover:bg-red-50 hover:text-[#ff5a67]">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-50">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl bg-[#fff5d9] p-4">
        <p className="text-2xl">🎁</p>
        <p className="mt-2 text-sm font-bold">Misi Harian</p>
        <p className="mt-1 text-xs text-slate-500">Selesaikan 1 pelajaran lagi</p>
      </div>
    </aside>
  );
}
