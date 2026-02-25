'use client';

import { useState, useEffect } from "react";
import { AppBar, Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography, TableBody,TableContainer, Table, TableRow, TableHead, TableCell, Pagination, Paper } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";



type ShowProductsProps = { currentPage: number; products: any; };

/*async function handlePageChange (event: any, page: number)  { 
    const router = useRouter();
    
    Cookies.set("currentPage", String(page), { expires: 1 }); 
    console.log("Page changed to:", page);
    router.push("/");
}*/

export default  function ShowProducts({ currentPage, products }: ShowProductsProps) {
  const router = useRouter();
  const totalPages = products.pagination || 1;
  
  // expira en 1 día router.push(`/?page=${page}`); };
  const handlePageChange = (event: any, page: number) => {
    Cookies.set("currentPage", String(page), { expires: 1 }); 
    router.push("/");
  } 
    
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
      
        <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        style={{ marginTop: "1rem" }}
      />
    </div>
  );

}
