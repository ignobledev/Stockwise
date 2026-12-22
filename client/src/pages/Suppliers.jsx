import CrudPage from "../components/CrudPage";

const fields = [
  { name: "name", label: "Supplier name" },
  { name: "phone", label: "Phone" },
  { name: "email", label: "Email", type: "email" },
  { name: "address", label: "Address", required: false },
];

const columns = [
  { label: "Supplier", render: (r) => <strong>{r.name}</strong> },
  { label: "Phone", key: "phone" },
  { label: "Email", key: "email" },
  { label: "Address", key: "address" },
];

export default function Suppliers() {
  return <CrudPage title="Suppliers" noun="supplier" endpoint="/suppliers" fields={fields} columns={columns} />;
}
