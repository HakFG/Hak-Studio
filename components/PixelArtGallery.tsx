import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { getSortedPixelArts, formatPixelArtDate } from "@/lib/pixelarts";

const paletteBorders: Record<string, string> = {
  neon: "hover:border-[#62e3c8]/70 hover:shadow-[0_30px_55px_-28px_rgba(98,227,200,.5)]",
  retro: "hover:border-[#ffb547]/70 hover:shadow-[0_30px_55px_-28px_rgba(255,181,71,.5)]",
  dark: "hover:border-[#ff6b5e]/70 hover:shadow-[0_30px_55px_-28px_rgba(255,107,94,.5)]",
  pastel: "hover:border-[#c084fc]/70 hover:shadow-[0_30px_55px_-28px_rgba(192,132,252,.5)]",
};

const paletteGlows: Record<string, string> = {
  neon: "shadow-[0_0_20px_rgba(98,227,200,.3)]",
  retro: "shadow-[0_0_20px_rgba(255,181,71,.3)]",
  dark: "shadow-[0_0_20px_rgba(255,107,94,.3)]",
  pastel: "shadow-[0_0_20px_rgba(192,132,252,.3)]",
};

const tagColors: Record<string, string> = {
  neon: "bg-[#62e3c8]/15 text-[#62e3c8]",
  retro: "bg-[#ffb547]/15 text-[#ffb547]",
  dark: "bg-[#ff6b5e]/15 text-[#ff6b5e]",
  pastel: "bg-[#c084fc]/15 text-[#c084fc]",
};

export default function PixelArtGallery() {
  const arts = getSortedPixelArts();
  const latestArts = arts.slice(0, 6);

  return (
    <section id="pixel-art" aria-labelledby="pixelart-title" className="mx-auto w-full max-w-[1400px] px-4 py-24 sm:px-8 sm:py-32">
      <div className="border-t-[3px] border-[#f4f0ff]/85 pt-8 sm:pt-10">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-xl bg-[#c084fc] text-[#15112b] shadow-[4px_4px_0_#62e3c8]">
            <Sparkles size={25} strokeWidth={2.6} aria-hidden />
          </span>
          <div>
            <p className="font-press text-[10px] text-[#62e3c8]">PIXEL VAULT</p>
            <h2 id="pixelart-title" className="font-press mt-2 text-3xl leading-tight text-[#f4f0ff] sm:text-4xl">Pixel Art</h2>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-base font-semibold leading-relaxed text-[#f4f0ff]/70">
            Minha coleção de pixel arts e sprites animados — cada pixel posicionado com carinho, frame a frame.
          </p>
          <Link
            href="/pixelart"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg border border-white/15 px-4 py-2 text-sm font-bold text-[#f4f0ff] transition-colors hover:border-[#c084fc] hover:bg-[#c084fc] hover:text-[#15112b]"
          >
            Ver galeria completa <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {latestArts.map((art) => {
          const pal = art.palette ?? "neon";
          return (
            <Link
              key={art.slug}
              href={`/pixelart/${art.slug}`}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border-2 border-white/15 bg-[#231b4d]/75 shadow-[0_18px_45px_-28px_rgba(0,0,0,.9)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-2 hover:border-white/30 ${paletteBorders[pal]}`}
            >
              {/* Pixel art display area - fills the screen container */}
              <div className="relative aspect-[2/1] w-full flex items-center justify-center overflow-hidden bg-[#0d0a1a]">
                {/* Checkerboard pattern overlay */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)",
                    backgroundSize: "16px 16px",
                    backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
                  }}
                />
                {/* Scanline effect */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
                  }}
                />
                {/* The GIF/image — occupies the entire space */}
                <Image
                  src={art.image}
                  alt={art.title}
                  width={800}
                  height={400}
                  unoptimized
                  className={`relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${paletteGlows[pal]}`}
                  style={{ imageRendering: "pixelated" }}
                />
                {/* Corner pixel decorations */}
                <span aria-hidden className="absolute left-2.5 top-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute right-2.5 top-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute bottom-2.5 left-2.5 size-1.5 bg-white/40" />
                <span aria-hidden className="absolute bottom-2.5 right-2.5 size-1.5 bg-white/40" />
              </div>

              {/* Info area */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  {art.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={`rounded-md px-2 py-0.5 font-press text-[7px] uppercase ${tagColors[pal]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-press mt-3 text-base leading-relaxed text-[#f4f0ff]">{art.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#f4f0ff]/60">{art.description}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <time dateTime={art.date} className="font-press text-[8px] text-[#ffb547]">{formatPixelArtDate(art.date)}</time>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f4f0ff] transition-colors group-hover:text-[#c084fc]">
                    Ver <ArrowUpRight size={14} aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
