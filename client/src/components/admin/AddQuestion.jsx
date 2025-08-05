import { useState } from 'react';
import axios from 'axios';
import '../../styles/AddQuestion.css'; // Import the CSS file

export default function AddQuestion() {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:5000/api/questions', {
        question,
        options,
        correctAnswer,
      }, {
        headers: {
          'x-auth-token': localStorage.getItem('adminToken'),
        }
      });

      alert('Question added successfully');
      setQuestion('');
      setOptions(['', '', '', '']);
      setCorrectAnswer(0);
    } catch (error) {
      alert('Failed to add question');
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-question-form">
      <label>
        Question:
        <input
          type="text"
          value={question}
          onChange={e => setQuestion(e.target.value)}
          required
        />
      </label>

      {options.map((opt, i) => (
        <label key={i}>
          Option {i + 1}:
          <input
            type="text"
            value={opt}
            onChange={e => handleOptionChange(i, e.target.value)}
            required
          />
        </label>
      ))}

      <label>
        Correct Answer Index (0-3):
        <input
          type="number"
          min="0"
          max="3"
          value={correctAnswer}
          onChange={e => setCorrectAnswer(parseInt(e.target.value, 10))}
          required
        />
      </label>

      <button type="submit">Add Question</button>
    </form>
  );
}