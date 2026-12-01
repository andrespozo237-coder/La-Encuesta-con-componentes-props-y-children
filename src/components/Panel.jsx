import styles from "./Panel.module.css";

const Panel = ({ id, title, children }) => (
  <section className={styles.panel} aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className={styles.title}>
      {title}
    </h2>
    {children}
  </section>
);

export default Panel;
