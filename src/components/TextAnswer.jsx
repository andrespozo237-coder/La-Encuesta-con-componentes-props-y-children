const TextAnswer = ({ questionId }) => {
  const textareaId = `q-${questionId}-answer`;

  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={3}
        placeholder="Escribe aquí tu respuesta..."
      />
    </div>
  );
};

export default TextAnswer;
