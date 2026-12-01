import styles from "./RegisterForm.module.css";

const RegisterForm = () => (
  <form className={styles.form} aria-label="Formulario de registro">
    <p className={styles.description}>
      Pantalla del estudiante para registrarse antes de responder la encuesta.
    </p>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="register-name">
        Nombre completo
      </label>
      <input
        id="register-name"
        className={styles.control}
        name="name"
        type="text"
        placeholder="Ej. Andrés Pozo"
        required
      />
    </div>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="register-email">
        Correo institucional
      </label>
      <input
        id="register-email"
        className={styles.control}
        name="email"
        type="email"
        placeholder="usuario@espe.edu.ec"
        aria-describedby="register-email-help"
        required
      />
      <p id="register-email-help" className={styles.help}>
        Usa tu correo institucional (@espe.edu.ec) para registrar tu participación.
      </p>
    </div>

    <div className={styles.field}>
      <label className={styles.label} htmlFor="register-career">
        Carrera
      </label>
      <select
        id="register-career"
        className={styles.control}
        name="career"
        defaultValue="ti"
      >
        <option value="ti">Tecnologías de la Información</option>
        <option value="software">Ingeniería de Software</option>
        <option value="telecom">Telecomunicaciones</option>
      </select>
    </div>

    <div className={styles.actions}>
      <button type="button" className={styles.button}>
        Comenzar encuesta
      </button>
    </div>
  </form>
);

export default RegisterForm;
