import styles from "./QuestionCard.module.css";

const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`;

  return (
    <fieldset className={styles.card} aria-describedby={progressId}>
      <legend className={styles.legend}>
        {question.text}
        {question.required ? " *" : ""}
      </legend>
      <p id={progressId} className={styles.progress}>
        {formatProgress(number, total)}
      </p>
      <div className={styles.options}>{children}</div>
    </fieldset>
  );
};

export default QuestionCard;
