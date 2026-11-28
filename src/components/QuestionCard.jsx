const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`;

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend className="question-legend">
        {question.text}
        {question.required ? " *" : ""}
      </legend>
      <p id={progressId} className="question-progress">
        {formatProgress(number, total)}
      </p>
      <div className="question-options">{children}</div>
    </fieldset>
  );
};

export default QuestionCard;
