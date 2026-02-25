'use client'

import { useState } from "react";
import { Box, TextField, Button, Typography, MenuItem } from "@mui/material";
import { useRouter } from "next/navigation";

export default function ProviderCreatePage() {
  const [businessName, setBusinessName] = useState("");
  const [type, setType] = useState(1);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const getToken = () => {
    return document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const token = getToken();
    if (!token) {
      alert("No estás autenticado. Haz login primero.");
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(
        "https://bapi.suajam.com/arteukimil/api/v1/inventory/supplier",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `JWT ${token}`,
          },
          body: JSON.stringify({ 
            business_name: businessName, 
            type,
            email,
            phone,
          }),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error("API ERROR: " + errorText);
      }

      const provider = await res.json();
      console.log("Provider creado:", provider);
      alert("Provider Created Successfully");
      router.push("/"); 

    } catch (error: any) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h5">Create Provider</Typography>

      <TextField
        label="Business Name"
        name="business_name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        required
        fullWidth
      />

      <TextField
        label="Email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        fullWidth
      />

      <TextField
        label="Phone"
        name="phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        fullWidth
      />

      <TextField
        select
        label="Type"
        name="type"
        value={type}
        onChange={(e) => setType(Number(e.target.value))}
        fullWidth
      >
        <MenuItem value={1}>Business</MenuItem>
        <MenuItem value={2}>Person</MenuItem>
      </TextField>

      <Button type="submit" variant="contained">
        Create Provider
      </Button>
    </Box>
  );
}
