"use client";
import Cookies from 'js-cookie';
import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "", username: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      alert("Por favor completa todos los campos");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Por favor ingresa un correo válido");
      return;
    }

    const getToken = () => {
    return document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
  };
    setLoading(true);

    /*const token = getToken();
    if (!token) {
      alert("No estás autenticado. Haz login primero.");
      router.push("/login");
      return;
    }*/

    try {
      const res = await fetch("https://bapi.suajam.com/arteukimil/api/v1/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json", 
        },
        body: JSON.stringify({ username: formData.username, email: formData.email, password: formData.password }),
        
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.error?.non_field_errors) {
          alert(result.error.non_field_errors.join(" "));
        } else if (result.raw) {
          
          console.error("RAW RESPONSE:", result.raw);
          alert("Error de autenticación: respuesta inesperada del servidor");
        } else {
          alert(result.error || "Error de login");
        }
        return;
      }    

    if (result.token) {
      Cookies.set('token', result.token); 
      Cookies.set('you', result.pk);
      router.push("/"); 
    }

    } catch (err) {
      console.error("Login error:", err);
      alert("No se pudo conectar con el servidor, intenta de nuevo.");
    } finally {
      setLoading(false);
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
      <Typography variant="h5">Login</Typography>
      
      <TextField
        label="username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        fullWidth
      />

      <Button type="submit" variant="contained" disabled={loading}>
        {loading ? "Ingresando..." : "Login"}
      </Button>
    </Box>
  );
}
