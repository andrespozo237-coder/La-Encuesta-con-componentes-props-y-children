import styles from "./Header.module.css";

const Header = () => (
  <header className={styles.header}>
    <h1 className={styles.title}>La Encuesta de la clase</h1>
    <p className={styles.subtitle}>
      Programación Integrativa de Componentes Web
    </p>
  </header>
);

export default Header;
