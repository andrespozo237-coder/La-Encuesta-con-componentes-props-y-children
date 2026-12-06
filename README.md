# La Encuesta de la clase

Interfaz en React con Vite para el proyecto **La Encuesta de la clase** (Laboratorios 1 y 2). Muestra las tres pantallas de la aplicación (**Registro**, **Preguntas** y **Administración**) organizadas por componentes con CSS Modules, paso de datos por `props`, composición con `children`, manejo de eventos, estado centralizado en `App` con `useState` y accesibilidad con `useId` y `aria-live`.

## Funcionalidades implementadas

- **Componentes, `props` y `children` (Lab 1):** estructura modular en `src/components/` con estilos aislados (`*.module.css`) y marcado semántico accesible.
- **Eventos y estado en su dueño (Lab 2):**
  - `App` administra `answers` con `useState({})` como única fuente de verdad (los datos bajan por `props` y los eventos suben por callbacks `onAnswer`).
  - `ChoiceOption` y `TextAnswer` son controles controlados (`checked` / `value`) que notifican cada cambio mediante `onChange`.
  - El encabezado (`Header`) muestra el progreso en vivo (`Respondiste X de 3 preguntas`) con `aria-live="polite"`, calculado como valor derivado a partir de `answers`.
  - El botón **Borrar mis respuestas** reinicia `answers` a `{}` y permanece deshabilitado cuando no hay respuestas.
  - `Panel` usa `useId()` para generar identificadores únicos y enlazar `aria-labelledby` con su `<h2>` sin recibir una prop `id` manual.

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
- `src/App.jsx` y `src/App.module.css`: mantiene el estado `answers` (`useState`), calcula el progreso `answered`, define `handleAnswer` y `handleClear`, compone las tres pantallas dentro de `<main>` usando `Panel` y renderiza el botón **Borrar mis respuestas**.
- `src/index.css`: variables CSS globales, reset base, `#root` y foco visible (`:focus-visible`).
- `src/data/questions.js`: arreglo con las 3 preguntas de prueba.
- `src/components/`: un componente por archivo (`export default`) junto a su módulo de estilos `.module.css`:
  - `Header.jsx` y `Footer.jsx`: encabezado (con progreso `aria-live="polite"`) y pie semánticos de la página.
  - `Panel.jsx`: contenedor `<section>` reutilizable con `useId()`, `aria-labelledby` y `children`.
  - `RegisterForm.jsx`: formulario de registro (nombre, correo con `aria-describedby` y carrera).
  - `QuestionCard.jsx`: tarjeta `<fieldset>` con `<legend>`, función pura `formatProgress` (`aria-describedby`) y opciones por `children`.
  - `ChoiceOption.jsx` y `TextAnswer.jsx`: opciones de radio controladas (`checked`, `onAnswer`) y respuesta abierta en `<textarea>` controlada (`value`, `onAnswer`).
  - `AdminQuestionForm.jsx`: formulario para agregar preguntas (texto, tipo, opciones por línea y casilla de obligatoria).

## Uso de IA

- **Qué pedí:** Orientación sobre cómo estructurar y desarrollar el proyecto en Vite, así como ayuda para comprender la implementación de sus componentes.
- **Qué revisé y cambié:** Utilicé la IA como apoyo para identificar pequeños errores en el código, resolver algunas dudas y guiarme durante el desarrollo del proyecto. La implementación y los cambios fueron realizados por mí, siguiendo el material de clase..