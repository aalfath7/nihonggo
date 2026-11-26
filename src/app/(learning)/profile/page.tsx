import { Card } from "@/components/ui/Card";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Card className="p-7">
        <div className="flex items-center gap-5">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-[#ded8ff] text-2xl font-bold">H</div>
          <div>
            <h1 className="text-2xl font-extrabold">Haruka</h1>
            <p className="mt-1 text-sm text-slate-500">haruka@example.com</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
          <div><p className="text-2xl font-extrabold">12</p><p className="text-sm text-slate-400">Hari streak</p></div>
          <div><p className="text-2xl font-extrabold">24</p><p className="text-sm text-slate-400">Pelajaran</p></div>
          <div><p className="text-2xl font-extrabold">680</p><p className="text-sm text-slate-400">XP</p></div>
        </div>
      </Card>
    </div>
  );
}
