import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link"; 
import { AppBar, Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography, TableBody,TableContainer, Table, TableRow, TableHead, TableCell, Pagination, Paper } from "@mui/material";
import { text } from "stream/consumers";
import path from "path";
import ShowProducts from "./src/components/ShowProducts";

async function getProducts(token: string, currentPage: number) {
  console.log ("valor del page es:" + currentPage)
  const endPoint = `https://bapi.suajam.com/arteukimil/api/v1/catalog/product?page=${currentPage}&items=10`;
  const res = await fetch(
    endPoint,
    {
      headers: {
        Authorization: `JWT ${token}`,
      },
      next: { revalidate: 30 },
    }
  );


  const products = await res.json();
  return products;
}

/*async function ShowProducts({ currentPage }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;


  if (!token) redirect("/login");
  const products = await getProducts(token, currentPage);
  console.log("Productos obtenidos:", products);
  const totalPages = products.pagination || 1; 

  console.log("Total Pages:", totalPages);
  console.log("Current Page:", currentPage);
  console.log("Products Data:", products.pagination);
  
  return (
    <div>
      <h2>Lista de Productos</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Categoría</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.data.map((p: any) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.main_model?.presentation?.price}</TableCell>
                <TableCell>{p.category?.name}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Pagination count={totalPages} page={currentPage} color="primary" style={{ marginTop: "1rem" }} renderItem={(item) => (
          <Link href={`/dashboard?page=${item.page}`} passHref>
            <button style={{ margin: "0 4px", padding: "6px 12px", background: item.page === currentPage ? "#1976d2" : "#eee", color: item.page === currentPage ? "#fff" : "#000", border: "none", borderRadius: "4px", cursor: "pointer" }} >
              {item.page}
            </button>
          </Link>
        )}
      />
    </div>
  );

}*/

const drawerWidth = 240;

export default async function DashboardPage({searchParams = {} }: { searchParams?: Record<string, any>}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;
  //const currentPage = parseInt(searchParams?.page || "1", 10);
  //console.log("Current Page:", currentPage);
  //console.log("parametros de busqueda: ", searchParams);*/}
  
  const currentPage = await cookieStore.get("currentPage")?.value || "1";
  if (!token) redirect("/login");
  const products = await getProducts(token, currentPage);
  

  const drawer = (
    <Box sx={{width: drawerWidth}}>
      <Toolbar/>
      <List>
        {[
          { text: "Dashboard", path: "/dashboard" },
          { text: "Profile", path: "/profile" },
          { text: "Providers Create", path: "/provider/create"},
          { text: "Providers Details", path: "/provider/id" },
        ].map(({text, path}) => (
          <ListItem key={text} disablePadding>
            <Link href={path} passHref legacyBehavior>
            <ListItemButton component="a"sx={{
              width: "100%",
              "&:hover": {
             backgroundColor: "rgba(169, 158, 158, 0.08)", 
            boxShadow: "0px 2px 4px rgba(255, 255, 255, 0.2)", 
            },
            }}>
              <ListItemText primary={text} />
            </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  //if (!token) redirect("/login");
  //const products = await getProducts(token);
  //console.log("Productos obtenidos:", products);
  
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      {/* Top NAVBAR */}
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <h1>Dashboard</h1>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex" }}>
        {/* Sidebar */}
        <Box component="nav" sx={{ width: drawerWidth, flexShrink: 0 }}>
          <Drawer variant="permanent" sx={{
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}>
            {drawer}
          </Drawer>
        </Box>

        <Box component={"main"} sx={{ 
          ml: { sm: `${drawerWidth}px` },
              p: 3,
              mt: 8,
              maxWidth: 1200, 
              mx: "auto",
            }}
          >
          <Typography variant="h5" gutterBottom>Products</Typography>
          <ShowProducts currentPage={currentPage} products={products} />
        </Box>
      </Box>
    </Box>
  );
}
