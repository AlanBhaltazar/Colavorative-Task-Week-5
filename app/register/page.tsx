'use client'

import { useState } from "react";
import { TextField, Button, Box, Typography, RadioGroup, FormLabel,Radio, FormControlLabel } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Form() {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password1: "",
    password2: "",
    first_name: "",
    last_name: "",
    is_staff: false,
    is_superuser: false,
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(formData);
  };


  const handleRadioChange = (event) => {
    const value  = event.target.value;
    console.log(value);
    setFormData((prev) => ({ ...prev, is_staff: value === "is_staff", is_superuser: value === "is_superuser" }));
  }
 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (formData.password1 !== formData.password2) {
    alert("The passwords don't match");
    return;
  }

  try {
    const res = await fetch(
      "https://bapi.suajam.com/arteukimil/api/v1/auth/registration",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password1: formData.password1,
          password2: formData.password2,
          first_name: formData.first_name,
          last_name: formData.last_name,
          is_staff: formData.is_staff,
          is_superuser: formData.is_superuser,
        }),
      }
    );

    const data = await res.json(); 

    if (!res.ok) {
      
      let message = "";
      if (data.email) message += `Email: ${data.email.join(" ")}\n`;
      if (data.username) message += `Username: ${data.username.join(" ")}\n`;
      if (data.password1) message += `Password: ${data.password1.join(" ")}\n`;
      alert(message || "Error in the registration");
      return;
    }

    alert("User created successfully!");
    router.push("/login");
  } catch (error) {
    console.error(error);
    alert("Server Error");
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

        "& .MuiOutlinedInput-root": {
          "& fieldset": {
            borderColor: "#ff001988",
          },
          "&:hover fieldset": {
            borderColor: "#ffd54d",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#ffbb80",
          },
        },
        "& .MuiInputBase-input": {
          color: "#ffffff",
        },
        "& .MuiInputLabel-root": {
          color: "#cccccc",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#ff8080",
        },
      }}
    >
      <Typography variant="h5">Register</Typography>

      <TextField
        label="Username"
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
        name="password1"
        type="password1"
        value={formData.password1}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="Confirm Password"
        name="password2"
        type="password2"
        value={formData.password2}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        label="First Name"
        name="first_name"
        value={formData.first_name}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label="Last Name"
        name="last_name"
        value={formData.last_name}
        onChange={handleChange}
        fullWidth
      />

  
    <FormLabel id="demo-radio-buttons-group-label">Role:</FormLabel>
     <RadioGroup
      aria-labelledby="demo-radio-buttons-group-label"
      defaultValue="Staff"
      name="radio-buttons-group"
      onChange={handleRadioChange}
    >
      <FormControlLabel value="is_staff" control={<Radio />} label="Staff" />
      <FormControlLabel value="is_superuser" control={<Radio />} label="Admin" />
    </RadioGroup>

      <Button type="submit" variant="contained">
        Send
      </Button>
    </Box>
  );
}
