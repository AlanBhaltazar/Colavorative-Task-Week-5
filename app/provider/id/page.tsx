import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Box, Toolbar, List, ListItem, ListItemButton, ListItemText, AppBar, Typography } from "@mui/material";
import App from "next/app";

async function getProducts(token: string) {
  const res = await fetch(
    "https://bapi.suajam.com/arteukimil/api/v1/inventory/supplier",
    {
      headers: {
        Authorization: `JWT ${token}`,
      },
      next: { revalidate: 30 },
    }
  );

  if (!res.ok) throw new Error("Failed to fetch");
  const products = await res.json();
  return products;
}

async function ShowProducts() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;

  if (!token) redirect("/login");
  const products = await getProducts(token);

  console.log("Productos obtenidos:", products);

  return (<div>
    {products.length === 0 && <p>No products found</p>}
    {products.map((p: any) => (
      <li key={p.id}>
        {p.business_name || p.name || "No name"}
      <span> - {p.email || "No email"}</span>
      </li>      
    ))}
  </div>
  );
}

export default function IdProvider() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <h1>Providers Id</h1>
        </Toolbar>
      </AppBar>

      <Typography variant="h6" component="div" sx={{ flexGrow: 1, mt: 10 }}>
        <ShowProducts />
      </Typography>
    </Box>   
  )
}
