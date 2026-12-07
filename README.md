# NexJc Gaming — prototipo inicial

Prototipo web en Next.js para la biblioteca NexJc Gaming.

## Requisitos
- Node.js 20.9 o superior
- npm

## Ejecutar en tu computadora
1. Descomprime el ZIP.
2. Abre una terminal dentro de la carpeta `nexjc-gaming-prototype`.
3. Ejecuta:

```bash
npm install
npm run dev
```

4. Abre http://localhost:3000

## Funciones incluidas en esta demo
- Diseño adaptable a móvil y escritorio.
- Catálogo inicial de demostración.
- Búsqueda por nombre, categoría y plataforma.
- Filtros para PC, Android y consolas.
- Favoritos guardados en el navegador.
- Creación de listas locales de favoritos.
- Fichas de juego con enlaces externos HTTPS.
- Comentarios locales de demostración.
- Panel de administración de demostración para agregar y eliminar fichas.
- Acceso demo del panel: `NEXJC-DEMO`.

## Importante: no publicar así todavía
Esta es una demostración frontend. Los datos se guardan en `localStorage` del navegador y no se sincronizan entre visitantes. El código de acceso demo está visible en el código y NO constituye seguridad. Los comentarios no requieren autenticación real. El enlace PayPal es provisional.

Antes de publicar NexJc Gaming en Internet, hay que implementar:
1. Supabase Auth con registro, verificación de correo y recuperación de contraseña.
2. Base de datos PostgreSQL para juegos, comentarios, listas y favoritos.
3. Row Level Security (RLS): solo tu cuenta autorizada podrá crear/editar/eliminar juegos; cada usuario solo podrá modificar sus propios favoritos y comentarios.
4. Panel de administración protegido en servidor, con tu usuario configurado como único administrador.
5. Moderación, límites anti-spam y validación de enlaces.
6. Enlace de donación de tu cuenta PayPal.
7. Dominio propio `nexjcgaming.com` (sujeto a disponibilidad y compra).
8. Revisión legal de derechos de distribución: publica solo juegos propios, libres o que tengas autorización para distribuir. En consolas, evita enlaces a ROMs, copias o firmware no autorizados.
9. Para Android, primero se puede ofrecer la PWA; una app en Google Play debe cumplir sus políticas, especialmente las reglas sobre descarga/instalación de otras aplicaciones.

## Personalización
- Edita los juegos de ejemplo en `starterGames` dentro de `app/page.tsx`.
- Cambia colores y estilos en `app/globals.css`.
- Sustituye el enlace de PayPal provisional por tu enlace oficial cuando esté configurado.
- Cambia el enlace de WhatsApp del pie de página por tu número internacional en formato `https://wa.me/593XXXXXXXXX`.

## Siguiente fase recomendada
Conectar Supabase y convertir este prototipo local en una plataforma multiusuario real.
