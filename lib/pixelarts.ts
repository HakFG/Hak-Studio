import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const pixelartDirectory = path.join(process.cwd(), "content", "pixelart");

export type PixelArtMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  image: string;
  tags: string[];
  palette?: "neon" | "retro" | "dark" | "pastel";
};

export type PixelArt = PixelArtMeta & { contentHtml: string };

function formatPixelArtMeta(slug: string, data: Record<string, unknown>): PixelArtMeta {
  const rawTags = data.tags;
  const tags: string[] = Array.isArray(rawTags)
    ? rawTags.map(String)
    : typeof rawTags === "string"
      ? rawTags.split(",").map((t: string) => t.trim())
      : [];

  const palette = data.palette;

  return {
    slug,
    title: String(data.title ?? "Pixel Art sem título"),
    date: String(data.date ?? ""),
    description: String(data.description ?? ""),
    image: String(data.image ?? ""),
    tags,
    palette:
      palette === "neon" || palette === "retro" || palette === "dark" || palette === "pastel"
        ? palette
        : "neon",
  };
}

export function getSortedPixelArts(): PixelArtMeta[] {
  if (!fs.existsSync(pixelartDirectory)) return [];

  return fs
    .readdirSync(pixelartDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const source = fs.readFileSync(path.join(pixelartDirectory, fileName), "utf8");
      const { data } = matter(source);
      return formatPixelArtMeta(slug, data);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPixelArt(slug: string): Promise<PixelArt | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  const filePath = path.join(pixelartDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  // For pixel art, the content is simpler — no remark processing needed,
  // just use the raw markdown content as plain text description
  const { remark } = await import("remark");
  const html = (await import("remark-html")).default;
  const processedContent = await remark().use(html).process(content);

  return {
    ...formatPixelArtMeta(slug, data),
    contentHtml: processedContent.toString(),
  };
}

export function formatPixelArtDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  return `${String(day).padStart(2, "0")} ${months[month - 1]} ${year}`;
}

export function getAllTags(arts: PixelArtMeta[]): string[] {
  const tagSet = new Set<string>();
  for (const art of arts) {
    for (const tag of art.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}
