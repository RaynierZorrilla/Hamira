# Hamira

Aplicación web para finanzas personales: presupuestos, metas, transacciones, reportes y un asistente con enfoque en claridad y control del día a día.

## Stack

- [React 19](https://react.dev/) y [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/) como bundler y servidor de desarrollo
- [React Router 7](https://reactrouter.com/) para el enrutado en el cliente
- [Tailwind CSS v4](https://tailwindcss.com/) y [shadcn/ui](https://ui.shadcn.com/) (Radix + componentes en `src/components/ui`)
- [Recharts](https://recharts.org/) para gráficos
- [Vercel Analytics](https://vercel.com/docs/analytics) en producción (`@vercel/analytics/react`)

## Requisitos

- Node.js 20+ (recomendado LTS)
- npm (o el gestor de paquetes que prefieras)

## Puesta en marcha

```bash
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173` (puerto por defecto de Vite).

## Scripts

| Comando        | Descripción                                      |
| -------------- | ------------------------------------------------ |
| `npm run dev`    | Servidor de desarrollo con recarga en caliente   |
| `npm run build`  | Compilación de producción en la carpeta `dist/`  |
| `npm run preview`| Sirve localmente el build de `dist/`             |

## Estructura del proyecto

```
src/
  App.tsx           # Definición de rutas
  main.tsx          # Entrada y montaje en el DOM
  globals.css       # Tailwind y variables de tema
  pages/            # Pantallas (landing, auth, dashboard)
  layouts/          # Layouts (p. ej. dashboard con sidebar)
  components/       # UI de negocio y carpeta `ui/` (shadcn)
  hooks/            # Hooks compartidos
  lib/              # Utilidades (p. ej. `cn()`)
public/             # Estáticos servidos tal cual
```


## Rutas principales

- `/` — Landing
- `/login`, `/register`, `/forgot-password` — Auth (flujos de ejemplo en UI)
- `/dashboard` — Resumen
- `/dashboard/transactions`, `/budgets`, `/goals`, `/reports`, `/assistant`, `/settings` — Secciones del panel

## Despliegue

El build es una SPA estática en `dist/`. En [Vercel](https://vercel.com/) el archivo `vercel.json` incluye un rewrite hacia `index.html` para que las rutas de React Router funcionen al recargar o enlazar directamente.

## Componentes UI (shadcn)

La configuración vive en `components.json` (estilo, alias y ruta del CSS). Para añadir componentes con el CLI de shadcn, sigue la documentación oficial y respeta los paths del proyecto.

## Licencia

Privado (`private: true` en `package.json`).
