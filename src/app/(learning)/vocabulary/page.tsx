import { Card } from "@/components/ui/Card";

const words = [
  ["こんにちは", "Konnichiwa", "Halo"],
  ["ありがとう", "Arigatou", "Terima kasih"],
  ["さようなら", "Sayounara", "Selamat tinggal"],
  ["おはよう", "Ohayou", "Selamat pagi"],
];

export default function VocabularyPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-extrabold">Kosakata</h1>
      <p className="mt-2 text-slate-500">Kumpulan kata yang baru dipelajari.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {words.map(([japanese, romaji, meaning]) => (
          <Card key={japanese} className="flex items-center justify-between p-5">
            <div>
              <p className="text-xl font-bold">{japanese}</p>
              <p className="mt-1 text-sm text-slate-400">{romaji}</p>
            </div>
            <p className="text-sm font-bold text-slate-600">{meaning}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
