"use client";

import { useState } from "react";

const juegos = [
  {
    id: 1,
    nombre: "The Legend of Zelda",
    genero: "Aventura",
    descripcion: "Explora un mundo lleno de aventuras.",
    imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800",
    estado: "Destacado",
    mega: "",
  },
  {
    id: 2,
    nombre: "Super Mario",
    genero: "Plataformas",
    descripcion: "Disfruta de una aventura clásica.",
    imagen: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800",
    estado: "Popular",
    mega: "",
  },
  {
    id: 3,
    nombre: "Pokémon",
    genero: "Aventura",
    descripcion: "Descubre criaturas y nuevos mundos.",
    imagen: "https://images.unsplash.com/photo-1542779283-429940ce8336?w=800",
    estado: "Nuevo",
    mega: "",
  },
  {
    id: 4,
    nombre: "Carreras",
    genero: "Carreras",
    descripcion: "Compite y demuestra tu habilidad.",
    imagen: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=800",
    estado: "Popular",
    mega: "",
  },
];

export default function Dashboard() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [seleccionado, setSeleccionado] = useState(null);

  const filtrados = juegos.filter((juego) => {
    const coincideNombre = juego.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "Todos" || juego.genero === categoria;

    return coincideNombre && coincideCategoria;
  });

  const boton = {
    background: "#0284c7",
    color: "white",
    border: 0,
    borderRadius: "8px",
    padding: "11px 17px",
    cursor: "pointer",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      fontFamily: "Arial",
      padding: "24px",
    }}>

      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #263449",
        paddingBottom: "20px",
      }}>
        <h1 style={{ color: "#38bdf8" }}>
          NexJc Gaming
        </h1>
        <span style={{ color: "#22c55e" }}>
          ● Catálogo público
        </span>
      </header>

      <section style={{
        marginTop: "35px",
        padding: "35px",
        background: "linear-gradient(120deg,#111827,#123456)",
        borderRadius: "16px",
        border: "1px solid #263449",
      }}>
        <h2 style={{ fontSize: "34px" }}>
          Tu mundo Nintendo Switch 🎮
        </h2>
        <p style={{ color: "#cbd5e1" }}>
          Explora nuestro catálogo de videojuegos.
        </p>
        <p style={{ color: "#22c55e", fontWeight: "bold" }}>
          DESCARGAS GRATUITAS
        </p>
      </section>

      <section style={{ marginTop: "35px" }}>
        <h2>Catálogo de videojuegos</h2>

        <input
          placeholder="Buscar videojuego..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "450px",
            padding: "14px",
            background: "#111827",
            color: "white",
            border: "1px solid #374151",
            borderRadius: "8px",
            boxSizing: "border-box",
          }}
        />

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          margin: "20px 0",
        }}>
          {["Todos", "Aventura", "Plataformas", "Carreras"].map((tipo) => (
            <button
              key={tipo}
              onClick={() => setCategoria(tipo)}
              style={{
                ...boton,
                background: categoria === tipo ? "#0284c7" : "#263449",
              }}
            >
              {tipo}
            </button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
          gap: "22px",
        }}>
          {filtrados.map((juego) => (
            <article key={juego.id} style={{
              background: "#111827",
              border: "1px solid #263449",
              borderRadius: "14px",
              overflow: "hidden",
            }}>
              <img
                src={juego.imagen}
                alt={juego.nombre}
                style={{
                  width: "100%",
                  height: "175px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "18px" }}>
                <span style={{ color: "#38bdf8" }}>
                  {juego.estado}
                </span>

                <h3>{juego.nombre}</h3>
                <p style={{ color: "#9ca3af" }}>
                  {juego.genero}
                </p>
                <p>{juego.descripcion}</p>

                <p style={{ color: "#22c55e", fontWeight: "bold" }}>
                  GRATIS
                </p>

                <button
                  onClick={() => setSeleccionado(juego)}
                  style={{ ...boton, width: "100%" }}
                >
                  Ver videojuego
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {seleccionado && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.85)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}>
          <div style={{
            background: "#111827",
            border: "1px solid #38bdf8",
            borderRadius: "15px",
            padding: "25px",
            width: "100%",
            maxWidth: "450px",
          }}>
            <h2>{seleccionado.nombre}</h2>
            <p>{seleccionado.descripcion}</p>
            <p>Género: {seleccionado.genero}</p>

            {seleccionado.mega ? (
              <a
                href={seleccionado.mega}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...boton,
                  display: "block",
                  textAlign: "center",
                  textDecoration: "none",
                }}
              >
                DESCARGAR GRATIS
              </a>
            ) : (
              <p style={{ color: "#9ca3af" }}>
                Descarga próximamente disponible.
              </p>
            )}

            <button
              onClick={() => setSeleccionado(null)}
              style={{ ...boton, marginTop: "15px" }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <footer style={{
        textAlign: "center",
        marginTop: "60px",
        color: "#64748b",
      }}>
        © 2026 NexJc Gaming
      </footer>

    </main>
  );
}







