import express from "express";
import cors from "cors";
import { fetchGoldPricePerGramUSD } from "./gold";
import {
  loadRawProducts,
  popularityToFive,
  computePriceUSD,
  type EnrichedProduct,
} from "./products";

const app = express();
app.use(cors());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/products", async (req, res) => {
  try {
    const priceMin = req.query.priceMin ? Number(req.query.priceMin) : undefined;
    const priceMax = req.query.priceMax ? Number(req.query.priceMax) : undefined;
    const popMin   = req.query.popMin   ? Number(req.query.popMin)   : undefined;
    const popMax   = req.query.popMax   ? Number(req.query.popMax)   : undefined;

    const goldPricePerGramUSD = await fetchGoldPricePerGramUSD();
    const raw = loadRawProducts();

    const products: EnrichedProduct[] = raw
      .map(p => {
        const priceUSD = computePriceUSD(p.popularityScore, p.weight, goldPricePerGramUSD);
        const popularity5 = popularityToFive(p.popularityScore);
        return { ...p, priceUSD, popularity5 };
      })
      .filter(p => {
        if (typeof popMin === "number" && p.popularityScore < popMin) return false;
        if (typeof popMax === "number" && p.popularityScore > popMax) return false;
        if (typeof priceMin === "number" && p.priceUSD < priceMin) return false;
        if (typeof priceMax === "number" && p.priceUSD > priceMax) return false;
        return true;
      });

    res.json({ goldPricePerGramUSD, products });
  } catch (err: any) {
    res.status(500).json({ error: err?.message ?? "Server error" });
  }
});

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
