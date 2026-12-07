
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Page() {
  const router = useRouter();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function iniciarSesion(e) {
    e.preventDefault();
    setCargando(true);
    setMensaje("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: correo,
        password: password
      });

      if (error) throw error;

      const user = data.user;

      if (!user || user.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setMensaje("Esta cuenta no tiene permisos de administrador.");
        return;
      }

      router.replace("/admin");

    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 20
    }}>
      <form onSubmit={iniciarSesion} style={{
        background: "#151b2e",
        padding: 30,
        borderRadius: 15,
        width: "100%",
        maxWidth: 400
      }}>
        <h1 style={{ color: "#00e5ff", textAlign: "center" }}>
          🎮 NexJc Gaming
        </h1>

        <h2 style={{ textAlign: "center" }}>
          Acceso administrador
        </h2>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={e => setCorreo(e.target.value)}
          required
          style={estilo}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={estilo}
        />

        <button type="submit" disabled={cargando} style={boton}>
          {cargando ? "Ingresando..." : "INICIAR SESIÓN"}
        </button>

        {mensaje && (
          <p style={{ color: "#f87171", textAlign: "center" }}>
            {mensaje}
          </p>
        )}
      </form>
    </main>
  );
}

const estilo = {
  display: "block",
  width: "100%",
  padding: 13,
  marginBottom: 15,
  borderRadius: 8,
  boxSizing: "border-box",
  background: "#080b16",
  color: "white",
  border: "1px solid #374151"
};

const boton = {
  width: "100%",
  padding: 14,
  background: "#00c8ff",
  color: "#080b16",
  border: 0,
  borderRadius: 8,
  fontWeight: "bold",
  cursor: "pointer"
};
