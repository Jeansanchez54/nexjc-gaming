import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexJc Gaming | Descubre tu próximo juego",
  description: "Biblioteca de videojuegos para PC, Android y consolas.",
  applicationName: "NexJc Gaming"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
