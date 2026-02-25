import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function GetToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;
  const you = cookieStore.get("you")?.value || null;
  
  console.log("Token en ProfilePage:", token);
  console.log("You en ProfilePage:", you);

  /*if (!token) {
    redirect("/login");
  }*/

  const res = await fetch("https://bapi.suajam.com/arteukimil/api/v1/auth/user/", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `JWT ${token}`,
    },
  });

  const user = await res.json();
  console.log("Respuesta de la API en ProfilePage:", user);
  return { token, user };
}

export default async function ProfilePage() {
  
  const { user } = await GetToken();  

  return (
    <div>
      <h1>Perfil de Usuario</h1>
      <p>Nombre: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
