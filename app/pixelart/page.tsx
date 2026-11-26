import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { getSortedPixelArts, formatPixelArtDate, getAllTags } from "@/lib/pixelarts";

export const metadata: Metadata = { title: "Pixel Art | Hak" };

const paletteBorders: Record<string, string> = {
  neon: "hover:border-[#62e3c8]/70 hover:shadow-[0_20px_40px_-20px_rgba(98,227,200,.4)]",
  retro: "hover:border-[#ffb547]/70 hover:shadow-[0_20px_40px_-20px_rgba(255,181,71,.4)]",
  dark: "hover:border-[#ff6b5e]/70 hover:shadow-[0_20px_40px_-20px_rgba(255,107,94,.4)]",
  pastel: "hover:border-[#c084fc]/70 hover:shadow-[0_20px_40px_-20px_rgba(192,132,252,.4)]",
};

const paletteGlows: Record<string, string> = {
  neon: "shadow-[0_0_24px_rgba(98,227,200,.25)]",
  retro: "shadow-[0_0_24px_rgba(255,181,71,.25)]",
  dark: "shadow-[0_0_24px_rgba(255,107,94,.25)]",
  pastel: "shadow-[0_0_24px_rgba(192,132,252,.25)]",
};

const tagColors: Record<string, string> = {
  neon: "bg-[#62e3c8]/15 text-[#62e3c8] border-[#62e3c8]/30",
  retro: "bg-[#ffb547]/15 text-[#ffb547] border-[#ffb547]/30",
  dark: "bg-[#ff6b5e]/15 text-[#ff6b5e] border-[#ff6b5e]/30",
  pastel: "bg-[#c084fc]/15 text-[#c084fc] border-[#c084fc]/30",
};

export default function PixelArtPage() {
  const arts = getSortedPixelArts();
  const tags = getAllTags(arts);

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[1120px] px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Link href="/#pixel-art" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-[#f4f0ff]/70 transition-colors hover:text-[#c084fc]">
        <ArrowLeft size={17} aria-hidden /> Voltar ao portfólio
      </Link>

      <header className="mt-12 border-t-[3px] border-[#f4f0ff]/85 pt-10">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#c084fc] text-[#15112b] shadow-[5px_5px_0_#62e3c8]">
            <Sparkles size={28} aria-hidden />
          </span>
          <div>
            <p className="font-press text-[10px] text-[#62e3c8]">PIXEL VAULT</p>
            <h1 className="font-press mt-2 text-3xl leading-tight text-[#f4f0ff] sm:text-4xl">Pixel Art</h1>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f4f0ff]/70">
          Cada sprite, cada frame, cada pixel — a galeria completa das minhas criações em pixel art.
        </p>

        {/* Tags cloud */}
        {tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-press text-[8px] uppercase text-[#f4f0ff]/60 transition-colors hover:border-[#c084fc]/50 hover:text-[#c084fc]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Gallery grid */}
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {arts.map((art) => {
          const pal = art.palette ?? "neon";
          return (
            <Link
              key={art.slug}
              href={`/pixelart/${art.slug}`}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 border-white/15 bg-[#231b4d]/75 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 ${paletteBorders[pal]}`}
            >
              {/* Display area — fills the screen container */}
              <div className="relative aspect-[2/1] w-full flex items-center justify-center overflow-hidden bg-[#0d0a1a]">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)",
                    backgroundSize: "16px 16px",
                    backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
                  }}
                />
                <Image
                  src={art.image}
                  alt={art.title}
                  width={800}
                  height={400}
                  unoptimized
                  className={`relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${paletteGlows[pal]}`}
                  style={{ imageRendering: "pixelated" }}
                />
                <span aria-hidden className="absolute left-2.5 top-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute right-2.5 top-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute bottom-2.5 left-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute bottom-2.5 right-2.5 size-1.5 bg-white/40" />
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-1.5">
                  {art.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={`rounded-md border px-2 py-0.5 font-press text-[7px] uppercase ${tagColors[pal]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="font-press mt-3 text-base leading-relaxed text-[#f4f0ff]">{art.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#f4f0ff]/60">{art.description}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <time dateTime={art.date} className="font-press text-[8px] text-[#ffb547]">{formatPixelArtDate(art.date)}</time>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f4f0ff] transition-colors group-hover:text-[#c084fc]">
                    Ver arte <ArrowUpRight size={14} aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {arts.length === 0 && (
        <div className="mt-20 flex flex-col items-center text-center">
          <div className="grid size-20 place-items-center rounded-3xl border-2 border-dashed border-white/20 bg-[#231b4d]/50">
            <Sparkles size={32} className="text-[#c084fc]/50" />
          </div>
          <p className="font-press mt-6 text-sm text-[#f4f0ff]/50">Nenhuma pixel art ainda...</p>
          <p className="mt-3 text-sm text-[#f4f0ff]/40">Adicione arquivos .md em content/pixelart/ para começar!</p>
        </div>
      )}
    </main>
  );
}
