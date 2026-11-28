# Laboratorio 1 · La Encuesta con componentes, props y children

Interfaz en React de **La Encuesta de la clase** con sus tres pantallas apiladas (**Registro**, **Preguntas** y **Administración**), construida siguiendo Component-Driven Development (CDD), funciones puras, paso de datos por `props`, composición con `children`, semántica HTML5 y accesibilidad ARIA.

## Estructura del proyecto

```text
encuesta/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── questions.js
    └── components/
        ├── Header.jsx
        ├── Footer.jsx
        ├── Panel.jsx
        ├── RegisterForm.jsx
        ├── QuestionCard.jsx
        ├── ChoiceOption.jsx
        ├── TextAnswer.jsx
        └── AdminQuestionForm.jsx
```

## Cómo ejecutar el proyecto

1. Clonar el repositorio e ingresar a la carpeta del proyecto:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd encuesta
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección que indica la terminal (por defecto `http://localhost:5173`).

## Componentes y responsabilidades

- **`Header`** (`src/components/Header.jsx`): Encabezado semántico `<header>` con el título principal `<h1>` de la aplicación.
- **`Footer`** (`src/components/Footer.jsx`): Pie de página semántico `<footer>` con la información institucional.
- **`Panel`** (`src/components/Panel.jsx`): Contenedor reutilizable `<section>` enlazado mediante `aria-labelledby` a su `<h2>` interno (`${id}-title`), que renderiza cualquier contenido recibido por `children`.
- **`RegisterForm`** (`src/components/RegisterForm.jsx`): Formulario de registro con campos de nombre, correo institucional (con texto de ayuda conectado mediante `aria-describedby`) y carrera, cada uno con su `<label htmlFor="...">` e `id` único.
- **`QuestionCard`** (`src/components/QuestionCard.jsx`): Tarjeta de pregunta con `<fieldset>` y `<legend>`, función pura `formatProgress(number, total)` que devuelve `"Pregunta X de Y"` vinculada al `<fieldset>` mediante `aria-describedby`, y composición de opciones a través de `children` (sin acoplarse a radios ni campos de texto).
- **`ChoiceOption`** (`src/components/ChoiceOption.jsx`): Opción de selección única (`<input type="radio">`) con `id` derivado de `questionId` y `option.value`, y `<label htmlFor="...">`.
- **`TextAnswer`** (`src/components/TextAnswer.jsx`): Campo de respuesta abierta (`<textarea>`) con `<label htmlFor="...">` y nombre accesible.
- **`AdminQuestionForm`** (`src/components/AdminQuestionForm.jsx`): Formulario para agregar nuevas preguntas (texto, tipo, opciones una por línea con `aria-describedby`, casilla de pregunta obligatoria y botón «Agregar pregunta»).

## Declaración de uso de IA

- **Qué se pidió a la IA:** Asistencia para estructurar el proyecto base con Vite (`react`), generar la maquetación accesible de los 8 componentes solicitados en la guía del Laboratorio 1 (`Header`, `Footer`, `Panel`, `RegisterForm`, `QuestionCard`, `ChoiceOption`, `TextAnswer`, `AdminQuestionForm`) y redactar los estilos CSS para visualizar las tres pantallas apiladas/organizadas sin errores ni avisos en consola.
- **Qué se revisó y ajustó:** Se verificó que todas las rutas de importación utilicen `./` y coincidan exactamente en mayúsculas y minúsculas (`PascalCase`) con los nombres de archivo en `src/components/`, que ningún componente interno lea `questions` directamente desde `src/data/questions.js` (todos los datos bajan por `props` desde `App.jsx`), que `formatProgress` sea una función pura, y que en Chrome DevTools (`Elements` → `Accessibility`) cada sección, grupo de pregunta (`fieldset` / `legend` / `aria-describedby`) y control de formulario tenga su `Name` y `Description` accesibles correctamente asignados.
