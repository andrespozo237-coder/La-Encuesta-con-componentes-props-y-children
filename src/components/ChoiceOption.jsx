import styles from "./ChoiceOption.module.css";

const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `q-${questionId}-opt-${option.value}`;

  return (
    <div className={styles.option}>
      <input
        id={inputId}
        className={styles.radio}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={() => onAnswer(questionId, option.value)}
      />
      <label className={styles.label} htmlFor={inputId}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;
