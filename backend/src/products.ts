import fs from "fs";
import path from "path";

export type Images = { yellow: string; rose: string; white: string };
export type RawProduct = {
  name: string;
  popularityScore: number; // 0..1
  weight: number;          // gram
  images: Images;
};

const dataPath = path.join(process.cwd(), "data", "products.json");

export function loadRawProducts(): RawProduct[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  const arr = JSON.parse(raw);
  if (!Array.isArray(arr)) throw new Error("products.json formatı dizi olmalı");
  return arr;
}

export function popularityToFive(score: number): number {
  return Math.round(score * 5 * 10) / 10;
}

export function computePriceUSD(
  popularityScore: number,
  weight: number,
  goldPerGramUSD: number
): number {
  const price = (popularityScore + 1) * weight * goldPerGramUSD;
  return Math.round(price * 100) / 100;
}

export type EnrichedProduct = RawProduct & {
  priceUSD: number;
  popularity5: number;
};
