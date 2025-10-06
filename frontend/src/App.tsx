import React, { useEffect, useState } from "react";
import { fetchProducts, type Product } from "./api";
import ProductCard from "./components/ProductCard";

export default function App() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const d = await fetchProducts();
        setItems(d.products);
      } catch (e: any) {
        console.error(e);
        setErr(e?.message ?? "Unknown error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="container">
      <h1 className="brand">Gold Boutique</h1>

      {loading && <div>Loading…</div>}
      {err && <div style={{ color: "crimson" }}>Error: {err}</div>}
      {!loading && !err && items.length === 0 && <div>No products.</div>}

      {!loading && !err && items.length > 0 && (
        <div className="grid">
          {items.map((p, i) => (
            <ProductCard key={i} p={p} />
          ))}
        </div>
      )}

      <style>{`
        .container {
          max-width: 1400px;
          margin: 32px auto;
          padding: 0 16px;
        }
        .brand {
          font-size: 28px;
          margin: 0 0 16px;
          font-weight: 700;
          font-family: "Montserrat", sans-serif;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr); /* responsive */
          gap: 20px;
        }

        /* Eğer her zaman tam 4 sütun istiyorsan, yukarıdaki satır yerine bunu kullan 👇 */
        /* grid-template-columns: repeat(4, 1fr); */
      `}</style>
    </div>
  );
}
