import { useEffect, useState } from "react";
import api from "../api/axios";

export default function StockMovements() {
  const [products, setProducts] = useState([]);
  const [history, setHistory] = useState([]);
  const [form, setForm] = useState({ product: "", type: "IN", quantity: "", note: "" });
  const [message, setMessage] = useState({ text: "", bad: false });

  const load = () => {
    api.get("/products").then((r) => setProducts(r.data));
    api.get("/stock/history").then((r) => setHistory(r.data));
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", bad: false });
    try {
      // POST /stock/in or /stock/out
      await api.post(`/stock/${form.type.toLowerCase()}`, { ...form, quantity: Number(form.quantity) });
      setMessage({ text: "Stock updated.", bad: false });
      setForm({ ...form, quantity: "", note: "" });
      load();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Could not update stock.", bad: true });
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section>
      <header className="page-head"><h1>Stock movements</h1></header>

      <form className="inline-form" onSubmit={submit}>
        <label>Product
          <select required value={form.product} onChange={set("product")}>
            <option value="">Choose a product</option>
            {products.map((p) => <option key={p._id} value={p._id}>{p.name} ({p.quantity} in stock)</option>)}
          </select>
        </label>
        <label>Type
          <select value={form.type} onChange={set("type")}>
            <option value="IN">Stock in (purchase)</option>
            <option value="OUT">Stock out (sale)</option>
          </select>
        </label>
        <label>Quantity<input type="number" min="1" required value={form.quantity} onChange={set("quantity")} /></label>
        <label>Note<input value={form.note} onChange={set("note")} /></label>
        <button className="btn">Record movement</button>
      </form>
      {message.text && <p className={message.bad ? "error" : "success"}>{message.text}</p>}

      <h2>History</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Quantity</th><th>Note</th></tr></thead>
          <tbody>
            {history.map((m) => (
              <tr key={m._id}>
                <td>{new Date(m.date).toLocaleDateString("en-IN")}</td>
                <td>{m.product?.name || "Deleted product"}</td>
                <td><span className={`tag ${m.type === "IN" ? "in" : "out"}`}>{m.type === "IN" ? "In" : "Out"}</span></td>
                <td>{m.quantity}</td>
                <td>{m.note}</td>
              </tr>
            ))}
            {history.length === 0 && <tr><td colSpan="5" className="empty">No movements recorded. Record a purchase or sale above.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
