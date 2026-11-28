# Laboratorio 1 - La Encuesta

Interfaz en React con Vite para el proyecto de la encuesta de clase. Incluye las pantallas de registro, preguntas y administración separadas por componentes en `src/components/` y los datos iniciales en `src/data/questions.js`.

## Cómo ejecutarlo

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir `http://localhost:5173` en el navegador.

## Uso de IA

- **Qué pedí:** Ayuda para armar la estructura del proyecto en Vite, escribir los componentes (`Header`, `Footer`, `Panel`, `RegisterForm`, `QuestionCard`, `ChoiceOption`, `TextAnswer`, `AdminQuestionForm`) y revisar errores de JSX, `props`/`children` y accesibilidad (`label` con `htmlFor`, `fieldset`/`legend` y `aria-describedby`).
- **Qué revisé y cambié:** Ajusté la distribución de los paneles a tres columnas horizontales, comprobé que `App.jsx` use un fragmento `<>...</>` sin `div` innecesarios y verifiqué el proyecto con el material de clase (`02-08` a `03-07`) y `npm run lint`.
