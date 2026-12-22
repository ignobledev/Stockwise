import { useEffect, useState } from "react";
import api from "../api/axios";
import CrudPage from "../components/CrudPage";
import StockBar from "../components/StockBar";

export default function Products() {
  const [suppliers, setSuppliers] = useState([]);
  useEffect(() => { api.get("/suppliers").then((r) => setSuppliers(r.data)).catch(() => {}); }, []);

  const fields = [
    { name: "name", label: "Product name" },
    { name: "sku", label: "SKU" },
    { name: "category", label: "Category" },
    { name: "price", label: "Price (₹)", type: "number" },
    { name: "quantity", label: "Quantity in stock", type: "number" },
    { name: "reorderLevel", label: "Reorder level", type: "number" },
    { name: "supplier", label: "Supplier", type: "select", options: suppliers.map((s) => ({ value: s._id, label: s.name })) },
  ];

  const columns = [
    { label: "Product", render: (r) => <><strong>{r.name}</strong><div className="sub">{r.sku}</div></> },
    { label: "Category", key: "category" },
    { label: "Price", render: (r) => `₹${Number(r.price).toLocaleString("en-IN")}` },
    { label: "Stock", render: (r) => <StockBar quantity={r.quantity} reorderLevel={r.reorderLevel} /> },
    { label: "Supplier", render: (r) => r.supplier?.name || "None" },
  ];

  return <CrudPage title="Products" noun="product" endpoint="/products" fields={fields} columns={columns} />;
}
