import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function EditQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/questions`);
        const found = res.data.find(q => q._id === id);
        if (found) {
          setQuestion(found.question);
          setOptions(found.options);
          setCorrectAnswer(found.correctAnswer);
        }
      } catch (err) {
        alert('Failed to load question');
      }
    };
    fetchQuestion();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/questions/${id}`, {
        question,
        options,
        correctAnswer
      }, {
        headers: {
          'x-auth-token': localStorage.getItem('adminToken'),
        }
      });
      alert('Question updated!');
      navigate('/admin/questions');
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Question:
        <input value={question} onChange={(e) => setQuestion(e.target.value)} required />
      </label>

      {options.map((opt, i) => (
        <label key={i}>
          Option {i + 1}:
          <input
            value={opt}
            onChange={(e) => {
              const newOptions = [...options];
              newOptions[i] = e.target.value;
              setOptions(newOptions);
            }}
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
          onChange={(e) => setCorrectAnswer(parseInt(e.target.value))}
          required
        />
      </label>

      <button type="submit">Update Question</button>
    </form>
  );
}
