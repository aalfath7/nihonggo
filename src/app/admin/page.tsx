import { Card } from "@/components/ui/Card";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-extrabold">Admin Nihonggo Apps</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {[["Pengguna", "1,284"], ["Pelajaran", "42"], ["Kosakata", "3,610"]].map(([label, value]) => (
          <Card key={label} className="p-6"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-3xl font-extrabold">{value}</p></Card>
        ))}
      </div>
    </main>
  );
}
