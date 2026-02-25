"use client";
import { useState } from "react";

export default function EditProviderForm({ provider }: any) {
  const [form, setForm] = useState({
    business_name: provider.name,
    type: provider.type,
    id: provider.id,
  });

  async function handleSubmit(e: any) {
    e.preventDefault();
    const res = await fetch(
      "https://bapi.suajam.com/arteukimil/api/v1/inventory/supplier",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    if (res.ok) {
      alert("Provider actualizado");
      window.location.reload();
    } else {
      alert("Error al actualizar");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.business_name}
        onChange={(e) =>
          setForm({ ...form, business_name: e.target.value })
        }
      />
      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: Number(e.target.value) })}
      >
        <option value={1}>Business</option>
        <option value={2}>Person</option>
      </select>
      <button type="submit">Actualizar</button>
    </form>
  );
}
