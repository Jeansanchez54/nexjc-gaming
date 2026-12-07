
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todos");

  useEffect(() => {
    async function cargarJuegos() {
      const { data, error } = await supabase
        .from("juegos")
        .select("*")
        .eq("publicado", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error cargando juegos:", error.message);
      } else {
        setJuegos(data || []);
      }

      setCargando(false);
    }

    cargarJuegos();
  }, []);

  const juegosFiltrados = juegos.filter((juego) => {
    const coincideNombre = juego.nombre
      ?.toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "Todos" || juego.genero === categoria;

    return coincideNombre && coincideCategoria;
  });

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      fontFamily: "Arial"
    }}>
      <header style={{
        padding: "25px",
        background: "#111827",
        borderBottom: "1px solid #263449",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 15
      }}>
        <h1 style={{ color: "#38bdf8", margin: 0 }}>
          🎮 NexJc Gaming
        </h1>

        <span style={{ color: "#22c55e" }}>
          DESCARGAS GRATUITAS
        </span>
      </header>

      <section style={{
        textAlign: "center",
        padding: "55px 20px",
        background: "linear-gradient(135deg, #111827, #172554)"
      }}>
        <h2 style={{ fontSize: "36px" }}>
          Tu mundo gamer comienza aquí
        </h2>

        <p style={{ color: "#cbd5e1" }}>
          Descubre y descarga tus juegos favoritos gratis.
        </p>

        <p style={{ color: "#38bdf8" }}>
          PC | ANDROID | CONSOLAS
        </p>
      </section>

      <section style={{
        padding: "30px 20px",
        maxWidth: "1200px",
        margin: "auto"
      }}>
        <h2 style={{ color: "#38bdf8" }}>
          Catálogo de juegos
        </h2>

        <input
          placeholder="Buscar juego..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          style={estiloInput}
        />

        <div style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          margin: "15px 0 25px"
        }}>
          {["Todos", "PC", "Android", "Consolas"].map(opcion => (
            <button
              key={opcion}
              onClick={() => setCategoria(opcion)}
              style={{
                padding: "11px 18px",
                border: 0,
                borderRadius: 8,
                cursor: "pointer",
                color: "white",
                background: categoria === opcion
                  ? "#0284c7"
                  : "#263449"
              }}
            >
              {opcion}
            </button>
          ))}
        </div>

        {cargando ? (
          <p>Cargando catálogo...</p>
        ) : juegosFiltrados.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>
            No hay juegos publicados todavía.
          </p>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: 20
          }}>
            {juegosFiltrados.map(juego => (
              <article key={juego.id} style={{
                background: "#151b2e",
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid #263449"
              }}>
                {juego.portada && (
                  <img
                    src={juego.portada}
                    alt={juego.nombre}
                    style={{
                      width: "100%",
                      height: 170,
                      objectFit: "cover"
                    }}
                  />
                )}

                <div style={{ padding: 16 }}>
                  <h3>{juego.nombre}</h3>

                  <p style={{ color: "#38bdf8" }}>
                    {juego.genero}
                  </p>

                  <p style={{ color: "#cbd5e1" }}>
                    {juego.descripcion}
                  </p>

                  <p>Tamaño: {juego.tamano}</p>

                  {juego.enlace_mega && (
                    <a
                      href={juego.enlace_mega}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={botonDescarga}
                    >
                      DESCARGAR GRATIS
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer style={{
        textAlign: "center",
        padding: 25,
        background: "#111827",
        color: "#9ca3af"
      }}>
        © 2026 NexJc Gaming - Todos los derechos reservados
      </footer>
    </main>
  );
}

const estiloInput = {
  width: "100%",
  padding: 14,
  borderRadius: 8,
  border: "1px solid #374151",
  background: "#151b2e",
  color: "white",
  boxSizing: "border-box"
};

const botonDescarga = {
  display: "block",
  textAlign: "center",
  padding: 13,
  background: "#0284c7",
  color: "white",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: "bold",
  marginTop: 15
};
