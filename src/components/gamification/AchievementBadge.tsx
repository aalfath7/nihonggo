export function AchievementBadge({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff5d9]">{icon}</span>
      <span className="text-sm font-bold">{title}</span>
    </div>
  );
}
