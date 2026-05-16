# For Rory 💌

Una página de amor hecha con Next.js 14 (App Router), TypeScript y CSS Modules.
Lista para desplegar en Vercel sin configuración adicional.

## Estructura

```
app/
  page.tsx          → Portada con botón "Click here, pretty Rory"
  letter/page.tsx   → Carta con animación de máquina de escribir
components/
  Particles.tsx     → Flores, corazones y pétalos animados (canvas)
```

## Probar localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Desplegar en Vercel

**Opción 1 — Desde la web (la más fácil):**
1. Sube esta carpeta a un repositorio en GitHub.
2. Entra a https://vercel.com/new
3. Importa el repositorio. Vercel detecta Next.js automáticamente.
4. Click en **Deploy**. Listo.

**Opción 2 — Desde la terminal:**
```bash
npm install -g vercel
vercel
```
Sigue las preguntas y al final tendrás la URL pública.

## Paleta de colores

- Negro `#0a0a0f`
- Rojo `#c01a2b` / rojo profundo `#8a0f1f`
- Rosa `#ff8fb1` / rosa suave `#ffc4d6`
- Azul `#2b4a7a` / azul suave `#6a8fc4`
- Gris `#6b6b78` / gris claro `#b8b8c2`

## Tipografías

- **Great Vibes** — el nombre "Rory"
- **Playfair Display** — botón y detalles
- **Cormorant Garamond** — cuerpo de la carta
- **Italianno** — firma final

Todas se cargan desde Google Fonts, no requieren instalación.

## Responsive

Diseñada mobile-first. Se ve perfecta en cualquier celular, tablet o escritorio.
Usa `100dvh` para evitar problemas con la barra del navegador en móvil.

Hecho con 💖
