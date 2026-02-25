"use client";

export default function DeleteButton({ id }: any) {
  async function handleDelete() {
    const res = await fetch(
      `https://bapi.suajam.com/arteukimil/api/v1/inventory/supplier/${id}`,
      { method: "DELETE" }
    );

    if (res.ok) {
      alert("Provider eliminado");
      window.location.href = "/";
    } else {
      alert("Error al eliminar");
    }
  }

  return <button onClick={handleDelete}>Eliminar</button>;
}
