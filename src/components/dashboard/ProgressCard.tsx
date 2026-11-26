export function ProgressCard() {
  return (
    <div className="rounded-2xl bg-[#272a3d] p-6 text-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-300">Progres Mingguan</p>
          <p className="mt-2 text-3xl font-bold">72%</p>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#ffb84d] text-xl">🔥</span>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-[72%] rounded-full bg-[#ffcc70]" />
      </div>
      <p className="mt-3 text-sm text-slate-300">5 dari 7 hari belajar</p>
    </div>
  );
}
