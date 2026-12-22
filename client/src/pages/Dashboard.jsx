import { useEffect, useState } from "react";
import api from "../api/axios";
import StatCard from "../components/StatCard";
import StockBar from "../components/StockBar";

// Expected API response from GET /dashboard:
// { totalProducts, totalStockValue, lowStockCount, lowStock: [], recentMovements: [] }
export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/dashboard").then((r) => setData(r.data)).catch(() => setError("Could not load the dashboard. Check that the server is running."));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="muted">Loading dashboard…</p>;

  return (
    <section>
      <header className="page-head"><h1>Dashboard</h1></header>

      <div className="stats">
        <StatCard label="Products" value={data.totalProducts} />
        <StatCard label="Stock value" value={`₹${Number(data.totalStockValue).toLocaleString("en-IN")}`} />
        <StatCard label="Below reorder level" value={data.lowStockCount} tone={data.lowStockCount ? "alert" : ""} />
      </div>

      <div className="two-col">
        <div>
          <h2>Needs restocking</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Product</th><th>Stock</th><th>Reorder at</th></tr></thead>
              <tbody>
                {data.lowStock.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td><StockBar quantity={p.quantity} reorderLevel={p.reorderLevel} /></td>
                    <td>{p.reorderLevel}</td>
                  </tr>
                ))}
                {data.lowStock.length === 0 && <tr><td colSpan="3" className="empty">Every product is above its reorder level.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2>Recent movements</h2>
          <ul className="feed">
            {data.recentMovements.map((m) => (
              <li key={m._id}>
                <span className={`tag ${m.type === "IN" ? "in" : "out"}`}>{m.type === "IN" ? "In" : "Out"}</span>
                <span>{m.quantity} × {m.product?.name || "Deleted product"}</span>
                <time>{new Date(m.date).toLocaleDateString("en-IN")}</time>
              </li>
            ))}
            {data.recentMovements.length === 0 && <li className="empty">No stock movements yet.</li>}
          </ul>
        </div>
      </div>
    </section>
  );
}
