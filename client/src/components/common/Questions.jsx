import React from 'react';
import '../../styles/common.css';

export default function Questions({ question, onChecked, selectedAnswer, showAnswers = false, index }) {
  if (!question) return null;

  return (
    <div className='questions'>
      <h2 className='text-light'>{question.question}</h2>

      <ul key={question._id}>
        {question.options.map((option, i) => {
          let optionClass = '';

          if (showAnswers) {
            const isCorrect = question.correctAnswer === i;
            const isSelected = selectedAnswer === i;

            if (isCorrect) optionClass = 'correct';
            else if (isSelected && !isCorrect) optionClass = 'wrong';
          } else if (selectedAnswer !== undefined) {
            if (selectedAnswer === i) {
              optionClass = (selectedAnswer === question.correctAnswer) ? 'correct' : 'wrong';
            }
          }

          return (
            <li key={i} className={optionClass}>
              <input
                type="radio"
                name={`question-${index}`}
                id={`q${index}-${i}`}
                checked={selectedAnswer === i}
                onChange={() => onChecked(i)}
                disabled={showAnswers || selectedAnswer !== undefined}
              />
              <label className='text-primary' htmlFor={`q${index}-${i}`}>{option}</label>
              <div className={`check ${selectedAnswer === i ? 'checked' : ''}`}></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}