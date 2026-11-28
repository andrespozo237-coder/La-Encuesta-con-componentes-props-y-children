const ChoiceOption = ({ questionId, option }) => {
  const inputId = `q-${questionId}-opt-${option.value}`;

  return (
    <div className="choice-option">
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
