import axios from "axios";

export type Product = {
  name: string;
  popularityScore: number;
  popularity5: number;
  weight: number;
  priceUSD: number;
  images: {
    yellow: string;
    rose: string;
    white: string;
  };
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
});

/**
 * Backend'den ürün listesini getirir
 */
export async function fetchProducts(params?: Record<string, string | number>) {
  const res = await api.get("/products", { params });
  return res.data as { goldPricePerGramUSD: number; products: Product[] };
}
