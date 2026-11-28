const RegisterForm = () => (
  <form className="form" aria-label="Formulario de registro">
    <p className="panel-description">
      Pantalla del estudiante para registrarse antes de responder la encuesta.
    </p>

    <div className="form-field">
      <label htmlFor="register-name">Nombre completo</label>
      <input
        id="register-name"
        name="name"
        type="text"
        placeholder="Ej. Andrés Pozo"
        required
      />
    </div>

    <div className="form-field">
      <label htmlFor="register-email">Correo institucional</label>
      <input
        id="register-email"
        name="email"
        type="email"
        placeholder="usuario@espe.edu.ec"
        aria-describedby="register-email-help"
        required
      />
      <p id="register-email-help" className="field-help">
        Usa tu correo institucional (@espe.edu.ec) para registrar tu participación.
      </p>
    </div>

    <div className="form-field">
      <label htmlFor="register-career">Carrera</label>
      <select id="register-career" name="career" defaultValue="ti">
        <option value="ti">Tecnologías de la Información</option>
        <option value="software">Ingeniería de Software</option>
        <option value="telecom">Telecomunicaciones</option>
      </select>
    </div>

    <div className="form-actions">
      <button type="button" className="btn-primary">
        Comenzar encuesta
      </button>
    </div>
  </form>
);

export default RegisterForm;
