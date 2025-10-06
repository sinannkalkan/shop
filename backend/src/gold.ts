import axios from "axios";

const BASE_URL = "https://api.gold-api.com";
const GRAMS_PER_TROY_OUNCE = 31.1034768;

export async function fetchGoldPricePerGramUSD(): Promise<number> {
  try {
    // XAU = Gold (Altın)
    const response = await axios.get(`${BASE_URL}/price/XAU`, { timeout: 8000 });
    const data = response.data;

    // Dönen JSON şöyle oluyor genelde:
    // { "symbol": "XAU", "price": 2400.12, "currency": "USD", "unit": "ounce" }

    const pricePerOunceUSD = data.price;
    if (!pricePerOunceUSD) throw new Error("API'den fiyat alınamadı.");

    // Ons -> gram dönüşümü
    const pricePerGramUSD = pricePerOunceUSD / GRAMS_PER_TROY_OUNCE;

    return Math.round(pricePerGramUSD * 100) / 100;
  } catch (error: any) {
    console.error("Altın fiyatı alınamadı:", error.message);
    throw new Error("Gold API hatası: " + error.message);
  }
}
