import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { getPixelArt, getSortedPixelArts, formatPixelArtDate } from "@/lib/pixelarts";

export const instant = false;

type PixelArtPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getSortedPixelArts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PixelArtPageProps): Promise<Metadata> {
  const { slug } = await params;
  const art = await getPixelArt(slug);
  return art
    ? { title: `${art.title} | Pixel Art | Hak`, description: art.description }
    : { title: "Pixel Art não encontrada | Hak" };
}

const paletteBg: Record<string, string> = {
  neon: "from-[#62e3c8]/10 via-transparent to-transparent",
  retro: "from-[#ffb547]/10 via-transparent to-transparent",
  dark: "from-[#ff6b5e]/10 via-transparent to-transparent",
  pastel: "from-[#c084fc]/10 via-transparent to-transparent",
};

const paletteGlows: Record<string, string> = {
  neon: "shadow-[0_0_60px_rgba(98,227,200,.2),0_0_120px_rgba(98,227,200,.08)]",
  retro: "shadow-[0_0_60px_rgba(255,181,71,.2),0_0_120px_rgba(255,181,71,.08)]",
  dark: "shadow-[0_0_60px_rgba(255,107,94,.2),0_0_120px_rgba(255,107,94,.08)]",
  pastel: "shadow-[0_0_60px_rgba(192,132,252,.2),0_0_120px_rgba(192,132,252,.08)]",
};

const paletteAccent: Record<string, string> = {
  neon: "text-[#62e3c8]",
  retro: "text-[#ffb547]",
  dark: "text-[#ff6b5e]",
  pastel: "text-[#c084fc]",
};

const tagColors: Record<string, string> = {
  neon: "bg-[#62e3c8]/15 text-[#62e3c8] border-[#62e3c8]/30",
  retro: "bg-[#ffb547]/15 text-[#ffb547] border-[#ffb547]/30",
  dark: "bg-[#ff6b5e]/15 text-[#ff6b5e] border-[#ff6b5e]/30",
  pastel: "bg-[#c084fc]/15 text-[#c084fc] border-[#c084fc]/30",
};

export default async function PixelArtDetailPage({ params }: PixelArtPageProps) {
  const { slug } = await params;
  const art = await getPixelArt(slug);
  if (!art) notFound();

  const pal = art.palette ?? "neon";

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[1080px] px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Link href="/pixelart" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-[#f4f0ff]/70 transition-colors hover:text-[#c084fc]">
        <ArrowLeft size={17} aria-hidden /> Voltar à galeria
      </Link>

      <article className="mt-12 overflow-hidden rounded-[2rem] border-2 border-white/15 bg-[#231b4d]/70 shadow-[0_32px_80px_-42px_rgba(0,0,0,1)]">
        {/* Hero display — the pixel art GIF occupying the entire frame */}
        <div className={`relative flex items-center justify-center overflow-hidden bg-[#0d0a1a] bg-gradient-to-b ${paletteBg[pal]}`}>
          {/* Checkerboard pattern — like pixel art editors */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
            }}
          />

          {/* Scanlines overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.15) 3px, rgba(255,255,255,0.15) 4px)",
            }}
          />

          {/* The pixel art itself — full width */}
          <Image
            src={art.image}
            alt={art.title}
            width={1200}
            height={600}
            unoptimized
            className={`relative z-10 block h-auto w-full object-contain ${paletteGlows[pal]}`}
            style={{ imageRendering: "pixelated", maxHeight: "80vh" }}
            priority
          />
        </div>

        {/* Content area below the art */}
        <div className="border-t border-white/15 px-6 py-10 sm:px-12 sm:py-14">
          {/* Header */}
          <div className="text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#c084fc] text-[#15112b] shadow-[4px_4px_0_#62e3c8]">
              <Sparkles size={24} aria-hidden />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {art.tags.map((tag) => (
                <span key={tag} className={`rounded-md border px-2.5 py-1 font-press text-[7px] uppercase ${tagColors[pal]}`}>
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-press mx-auto mt-6 max-w-2xl text-xl leading-[1.7] text-[#f4f0ff] sm:text-2xl">{art.title}</h1>

            <time dateTime={art.date} className="mt-4 block font-press text-[9px] text-[#ffb547]">
              {formatPixelArtDate(art.date)}
            </time>
          </div>

          {/* Description / story */}
          {art.contentHtml && (
            <div
              className="pixelart-content mx-auto mt-10 max-w-2xl"
              dangerouslySetInnerHTML={{ __html: art.contentHtml }}
            />
          )}
        </div>
      </article>
    </main>
  );
}
