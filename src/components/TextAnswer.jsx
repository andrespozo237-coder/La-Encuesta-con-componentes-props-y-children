import styles from "./TextAnswer.module.css";

const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = `q-${questionId}-answer`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={textareaId}>
        Tu respuesta
      </label>
      <textarea
        id={textareaId}
        className={styles.textarea}
        name={`question-${questionId}`}
        rows={3}
        placeholder="Escribe aquí tu respuesta..."
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;
