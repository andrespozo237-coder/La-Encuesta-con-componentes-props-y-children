import styles from "./Header.module.css";

const Header = ({ answered, total }) => (
  <header className={styles.header}>
    <h1 className={styles.title}>La Encuesta de la clase</h1>
    <p className={styles.subtitle}>
      Programación Integrativa de Componentes Web
    </p>
    <p className={styles.progress} aria-live="polite">
      Respondiste {answered} de {total} preguntas
    </p>
  </header>
);

export default Header;
