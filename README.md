# Portafolio - Darwyn Godoy

Proyecto React (Vite) que implementa el diseño del portafolio.

## Estructura

```
src/
  components/   -> piezas reutilizables (Navbar, ProfileHeader, About,
                    Skills, ProjectCard, Projects, Footer)
  pages/        -> páginas (Home.jsx arma la página completa)
  App.jsx
  main.jsx
  index.css     -> variables de color/tipografía (tokens del diseño)
public/
  avatar.svg    -> foto de perfil de reemplazo (cambia por tu foto real)
```

## Cómo correrlo en Visual Studio Code

1. Abre esta carpeta en VS Code (`File > Open Folder`).
2. Abre una terminal integrada (`` Ctrl+ñ `` o `Terminal > New Terminal`).
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Corre el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre la URL que te muestra la terminal (normalmente `http://localhost:5173`).

## Personalizar contenido

- **Foto de perfil:** reemplaza `public/avatar.svg` por tu foto (por ejemplo `avatar.jpg`) y actualiza la prop `avatarUrl` en `src/pages/Home.jsx`.
- **Habilidades y proyectos:** edita los arreglos `skills` y `projects` en `src/pages/Home.jsx`.
- **Redes/contacto:** edita `footerLinks` y el email en el mismo archivo.
- **Colores/tipografía:** ajusta las variables en `src/index.css` (`:root { ... }`).

## Deploy en Vercel

**Opción A — desde VS Code con Git + GitHub (recomendada):**
1. Sube el proyecto a un repositorio de GitHub:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin <URL_DE_TU_REPO>
   git push -u origin main
   ```
2. Entra a [vercel.com](https://vercel.com), inicia sesión con GitHub.
3. `Add New... > Project`, selecciona el repositorio.
4. Vercel detecta automáticamente Vite (Build Command: `npm run build`, Output: `dist`). Solo da clic en **Deploy**.

**Opción B — con Vercel CLI:**
```bash
npm install -g vercel
vercel login
vercel
```
Sigue las instrucciones en pantalla (acepta los valores por defecto que detecta para Vite).

Cada vez que hagas `git push`, Vercel vuelve a desplegar automáticamente.
