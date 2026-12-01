import styles from "./AdminQuestionForm.module.css";

const AdminQuestionForm = () => (
  <form className={styles.form} aria-label="Formulario para agregar pregunta">
    <p className={styles.description}>
      Pantalla de administración para crear y agregar nuevas preguntas a la encuesta.
    </p>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="admin-question-text">
        Texto de la pregunta
      </label>
      <input
        id="admin-question-text"
        className={styles.control}
        name="questionText"
        type="text"
        placeholder="Ej. ¿Qué herramienta prefieres para componentes?"
        required
      />
    </div>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="admin-question-type">
        Tipo de pregunta
      </label>
      <select
        id="admin-question-type"
        className={styles.control}
        name="questionType"
        defaultValue="single"
      >
        <option value="single">Opción única (radio)</option>
        <option value="text">Respuesta abierta (texto)</option>
      </select>
    </div>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="admin-question-options">
        Opciones (una por línea)
      </label>
      <textarea
        id="admin-question-options"
        className={styles.control}
        name="questionOptions"
        rows={3}
        placeholder={"Opción 1\nOpción 2\nOpción 3"}
        aria-describedby="admin-options-help"
      />
      <p id="admin-options-help" className={styles.help}>
        Escribe cada opción en una línea distinta si el tipo es opción única.
      </p>
    </div>

    <div className={`${styles.field} ${styles.fieldInline}`}>
      <input
        id="admin-question-required"
        name="questionRequired"
        type="checkbox"
        defaultChecked
      />
      <label className={styles.label} htmlFor="admin-question-required">
        Pregunta obligatoria
      </label>
    </div>

    <div className={styles.actions}>
      <button type="button" className={styles.button}>
        Agregar pregunta
      </button>
    </div>
  </form>
);

export default AdminQuestionForm;
