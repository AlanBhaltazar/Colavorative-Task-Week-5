import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FormEvent } from "react";

// No usamos "use client" aquí, todo se maneja en SSR

async function createProvider(business_name: string, type: number) {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login"); // si no hay token, redirige

  const res = await fetch("https://bapi.suajam.com/arteukimil/api/v1/inventory/supplier", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ business_name, type }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error("API ERROR: " + errorText);
  }

  return res.json();
}

export default async function ProviderCreatePage() {

  async function handleSubmit(formData: FormData) {
    "use server"; 
    const business_name = formData.get("business_name") as string;
    const type = Number(formData.get("type") || 1);

    const provider = await createProvider(business_name, type);
    console.log("Provider created:", provider);
    redirect("/"); 
  }

  return (
    <form action={handleSubmit}>
      <h1>Create Provider</h1>

      <label>
        Business Name:
        <input name="business_name" required />
      </label>

      <label>
        Type:
        <select name="type">
          <option value={1}>Business</option>
          <option value={2}>Person</option>
        </select>
      </label>

      <button type="submit">Create Provider</button>
    </form>
  );
}
