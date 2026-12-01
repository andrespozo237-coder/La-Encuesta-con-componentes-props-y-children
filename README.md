# Laboratorio 1 - La Encuesta

Interfaz en React con Vite para el proyecto **La Encuesta de la clase**. Muestra las tres pantallas de la aplicación (**Registro**, **Preguntas** y **Administración**) organizadas por componentes, paso de datos por `props`, composición con `children` y marcado accesible, todavía sin estado (`useState`).

## Requisitos

- Node.js (v22 o superior) y npm

## Cómo ejecutarlo

1. Clonar el repositorio y entrar a la carpeta del proyecto (`cd encuesta`).
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir `http://localhost:5173` en el navegador.

Otros scripts disponibles en `package.json`:
- `npm run lint`: revisa el código con `oxlint`.
- `npm run build`: genera la compilación de producción en `dist/`.

## Estructura del proyecto

- `index.html`: documento HTML raíz (`lang="es"`).
- `src/main.jsx`: monta `<App />` con `StrictMode` en `#root`.
- `src/App.jsx` y `src/App.module.css`: compone las tres pantallas dentro de `<main>` usando `Panel` y pasa los datos por `props`.
- `src/index.css`: variables CSS globales, reset base, `#root` y foco visible (`:focus-visible`).
- `src/data/questions.js`: arreglo con las 3 preguntas de prueba.
- `src/components/`: un componente por archivo (`export default`) junto a su módulo de estilos `.module.css`:
  - `Header.jsx` y `Footer.jsx`: encabezado y pie semánticos de la página.
  - `Panel.jsx`: contenedor `<section>` reutilizable con `aria-labelledby` y `children`.
  - `RegisterForm.jsx`: formulario de registro (nombre, correo con `aria-describedby` y carrera).
  - `QuestionCard.jsx`: tarjeta `<fieldset>` con `<legend>`, función pura `formatProgress` (`aria-describedby`) y opciones por `children`.
  - `ChoiceOption.jsx` y `TextAnswer.jsx`: opciones de radio y respuesta abierta en `<textarea>`.
  - `AdminQuestionForm.jsx`: formulario para agregar preguntas (texto, tipo, opciones por línea y casilla de obligatoria).

## Uso de IA

- **Qué pedí:** Orientación sobre cómo estructurar y desarrollar el proyecto en Vite, así como ayuda para comprender la implementación de sus componentes.
- **Qué revisé y cambié:** Utilicé la IA como apoyo para identificar pequeños errores en el código, resolver algunas dudas y guiarme durante el desarrollo del proyecto. La implementación y los cambios fueron realizados por mí, siguiendo el material de clase..