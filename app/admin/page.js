
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  // Seguridad
  const [verificando, setVerificando] = useState(true);
  const [autorizado, setAutorizado] = useState(false);

  // Formulario
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [portada, setPortada] = useState("");
  const [tamano, setTamano] = useState("");
  const [enlace, setEnlace] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  // Verificar administrador
  useEffect(() => {
    let activo = true;

    async function verificarAdmin() {
      try {
        const {
          data: { user },
          error
        } = await supabase.auth.getUser();

        if (error || !user) {
          window.location.replace("/admin/login");
          return;
        }

        if (user.app_metadata?.role !== "admin") {
          await supabase.auth.signOut();
          window.location.replace("/admin/login");
          return;
        }

        if (activo) {
          setAutorizado(true);
          setVerificando(false);
        }
      } catch (error) {
        console.error("Error de autenticación:", error);
        window.location.replace("/admin/login");
      }
    }

    verificarAdmin();

    return () => {
      activo = false;
    };
  }, []);

  // Cerrar sesión
  async function cerrarSesion() {
    setCargando(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMensaje("Error al cerrar sesión: " + error.message);
      setCargando(false);
      return;
    }

    window.location.replace("/admin/login");
  }

  // Agregar juego
  async function agregarJuego(e) {
    e.preventDefault();
    setCargando(true);
    setMensaje("");

    try {
      const {
        data: { user },
        error: authError
      } = await supabase.auth.getUser();

      if (authError || !user || user.app_metadata?.role !== "admin") {
        setMensaje("No tienes autorización para agregar juegos.");
        await supabase.auth.signOut();
        window.location.replace("/admin/login");
        return;
      }

      const { error } = await supabase
        .from("juegos")
        .insert([{
          nombre,
          genero,
          descripcion,
          portada,
          tamano,
          enlace_mega: enlace,
          publicado: true
        }]);

      if (error) {
        setMensaje("Error: " + error.message);
      } else {
        setMensaje("¡Juego guardado correctamente!");

        setNombre("");
        setGenero("");
        setDescripcion("");
        setPortada("");
        setTamano("");
        setEnlace("");
      }
    } catch (error) {
      setMensaje("Error inesperado: " + error.message);
    } finally {
      setCargando(false);
    }
  }

  // Pantallas de seguridad
  if (verificando) {
    return (
      <main style={fondo}>
        <h2>Verificando administrador...</h2>
      </main>
    );
  }

  if (!autorizado) {
    return null;
  }

  // Panel
  return (
    <main style={fondo}>

      <h1 style={{ color: "#00e5ff" }}>
        🎮 NexJc Gaming
      </h1>

      <h2>Panel de Administración</h2>

      <button
        type="button"
        onClick={cerrarSesion}
        disabled={cargando}
        style={botonSalir}
      >
        CERRAR SESIÓN
      </button>

      <form onSubmit={agregarJuego} style={{
        background: "#151b2e",
        padding: 20,
        borderRadius: 15,
        maxWidth: 500
      }}>

        <h3>Agregar nuevo juego</h3>

        <input
          placeholder="Nombre del juego"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
          style={estilo}
        />

        <select
          value={genero}
          onChange={e => setGenero(e.target.value)}
          required
          style={estilo}
        >
          <option value="">Seleccionar categoría</option>
          <option value="PC">PC</option>
          <option value="Android">Android</option>
          <option value="Consolas">Consolas</option>
        </select>

        <textarea
          placeholder="Descripción del juego"
          value={descripcion}
          onChange={e => setDescripcion(e.target.value)}
          style={estilo}
        />

        <input
          placeholder="URL de portada"
          value={portada}
          onChange={e => setPortada(e.target.value)}
          style={estilo}
        />

        <input
          placeholder="Tamaño (ejemplo: 8 GB)"
          value={tamano}
          onChange={e => setTamano(e.target.value)}
          required
          style={estilo}
        />

        <input
          type="url"
          placeholder="Enlace de descarga MEGA"
          value={enlace}
          onChange={e => setEnlace(e.target.value)}
          required
          style={estilo}
        />

        <button
          type="submit"
          disabled={cargando}
          style={boton}
        >
          {cargando ? "Procesando..." : "AGREGAR JUEGO"}
        </button>

        <p>{mensaje}</p>

      </form>
    </main>
  );
}

const fondo = {
  background: "#080b16",
  color: "white",
  minHeight: "100vh",
  padding: 25
};

const estilo = {
  display: "block",
  width: "100%",
  padding: 12,
  marginBottom: 12,
  borderRadius: 8,
  boxSizing: "border-box"
};

const boton = {
  width: "100%",
  padding: 14,
  background: "#00c8ff",
  color: "#080b16",
  border: "none",
  borderRadius: 8,
  fontWeight: "bold",
  cursor: "pointer"
};

const botonSalir = {
  padding: 12,
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: 8,
  fontWeight: "bold",
  cursor: "pointer",
  marginBottom: 20
};
