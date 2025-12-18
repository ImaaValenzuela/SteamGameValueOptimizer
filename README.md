# Steam Game Value Optimizer

Una aplicación para optimizar tu backlog de juegos de Steam, obteniendo datos precisos de ratings y tiempos de juego desde IGDB (Internet Game Database).

## Run Locally

**Prerequisites:** Node.js

1. Instala dependencias:
   `npm install`

2. Configura las variables de entorno:
   - Copia `.env.example` a `.env.local`
   - Obtén credenciales de IGDB en https://api-docs.igdb.com/
   - Para obtener `IGDB_ACCESS_TOKEN`, sigue la guía de autenticación OAuth con Twitch.

3. Ejecuta la app:
   `npm run dev`
