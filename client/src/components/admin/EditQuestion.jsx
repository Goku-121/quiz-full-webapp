import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../styles/edit-question.css';

export default function EditQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/questions/${id}`);
        
        if (!res.data) {
          throw new Error('Question data not received');
        }

        setFormData({
          question: res.data.question,
          options: res.data.options,
          correctAnswer: res.data.correctAnswer
        });
        
      } catch (err) {
        console.error('API Error:', err);
        setError(err.response?.data?.message || 
                err.message || 
                'Failed to load question');
        navigate('/admin/questions', { 
          state: { error: 'Question not found' } 
        });
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/questions/${id}`, formData);
      alert('Question updated successfully!');
      navigate('/admin/questions');
    } catch (err) {
      setError(err.response?.data?.message || 
              'Failed to update question. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading question...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button 
          onClick={() => navigate('/admin/questions')}
          className="back-btn"
        >
          Back to Questions
        </button>
      </div>
    );
  }

  return (
    <div className="edit-question-container">
      <h2 className="edit-question-title">Edit Question</h2>
      
      <form onSubmit={handleSubmit} className="edit-question-form">
        <div className="form-group">
          <label>Question:</label>
          <input
            type="text"
            name="question"
            value={formData.question}
            onChange={handleChange}
            required
          />
        </div>

        <div className="options-grid">
          {formData.options.map((opt, i) => (
            <div className="form-group" key={i}>
              <label>Option {i + 1}:</label>
              <input
                type="text"
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                required
              />
            </div>
          ))}
        </div>

        <div className="correct-answer-selector">
          <label>Correct Answer:</label>
          <select
            name="correctAnswer"
            value={formData.correctAnswer}
            onChange={handleChange}
            required
          >
            {formData.options.map((_, index) => (
              <option key={index} value={index}>
                Option {index + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="cancel-btn"
            onClick={() => navigate('/admin/questions')}
          >
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            Update Question
          </button>
        </div>
      </form>
    </div>
  );
}