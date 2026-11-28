const AdminQuestionForm = () => (
  <form className="form" aria-label="Formulario para agregar pregunta">
    <p className="panel-description">
      Pantalla de administración para crear y agregar nuevas preguntas a la encuesta.
    </p>

    <div className="form-field">
      <label htmlFor="admin-question-text">Texto de la pregunta</label>
      <input
        id="admin-question-text"
        name="questionText"
        type="text"
        placeholder="Ej. ¿Qué herramienta prefieres para componentes?"
        required
      />
    </div>

    <div className="form-field">
      <label htmlFor="admin-question-type">Tipo de pregunta</label>
      <select id="admin-question-type" name="questionType" defaultValue="single">
        <option value="single">Opción única (radio)</option>
        <option value="text">Respuesta abierta (texto)</option>
      </select>
    </div>

    <div className="form-field">
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea
        id="admin-question-options"
        name="questionOptions"
        rows={3}
        placeholder={"Opción 1\nOpción 2\nOpción 3"}
        aria-describedby="admin-options-help"
      />
      <p id="admin-options-help" className="field-help">
        Escribe cada opción en una línea distinta si el tipo es opción única.
      </p>
    </div>

    <div className="form-field form-field-inline">
      <input
        id="admin-question-required"
        name="questionRequired"
        type="checkbox"
        defaultChecked
      />
      <label htmlFor="admin-question-required">Pregunta obligatoria</label>
    </div>

    <div className="form-actions">
      <button type="button" className="btn-primary">
        Agregar pregunta
      </button>
    </div>
  </form>
);

export default AdminQuestionForm;
