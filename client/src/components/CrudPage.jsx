import { useEffect, useState } from "react";
import api from "../api/axios";

// Reusable list + add/edit form + delete, used by Products and Suppliers
export default function CrudPage({ title, noun, endpoint, fields, columns }) {
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  const load = () =>
    api.get(endpoint).then((r) => setRows(r.data)).catch(() => setError("Could not load data. Check that the server is running."));

  useEffect(() => { load(); }, [endpoint]);

  const openEdit = (row) => {
    const copy = { ...row };
    fields.filter((f) => f.type === "select").forEach((f) => {
      copy[f.name] = row[f.name]?._id ?? row[f.name] ?? "";
    });
    setForm(copy);
  };

  const save = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (form._id) await api.put(`${endpoint}/${form._id}`, form);
      else await api.post(endpoint, form);
      setForm(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || `Could not save the ${noun}.`);
    }
  };

  const remove = async (id) => {
    if (!window.confirm(`Delete this ${noun}?`)) return;
    await api.delete(`${endpoint}/${id}`);
    load();
  };

  const shown = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(query.toLowerCase()));

  return (
    <section>
      <header className="page-head">
        <h1>{title}</h1>
        <div className="tools">
          <input placeholder={`Search ${title.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn" onClick={() => setForm({})}>Add {noun}</button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => <th key={c.label}>{c.label}</th>)}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row._id}>
                {columns.map((c) => (
                  <td key={c.label}>{c.render ? c.render(row) : row[c.key]}</td>
                ))}
                <td className="actions">
                  <button className="link" onClick={() => openEdit(row)}>Edit</button>
                  <button className="link danger" onClick={() => remove(row._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr><td colSpan={columns.length + 1} className="empty">No {title.toLowerCase()} yet. Use “Add {noun}” to create the first one.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="overlay" onClick={() => setForm(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={save}>
            <h2>{form._id ? `Edit ${noun}` : `Add ${noun}`}</h2>
            {fields.map((f) => (
              <label key={f.name}>
                {f.label}
                {f.type === "select" ? (
                  <select value={form[f.name] || ""} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                    <option value="">None</option>
                    {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : (
                  <input
                    type={f.type || "text"}
                    required={f.required !== false}
                    min={f.type === "number" ? 0 : undefined}
                    value={form[f.name] ?? ""}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  />
                )}
              </label>
            ))}
            <div className="modal-actions">
              <button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn">Save {noun}</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
