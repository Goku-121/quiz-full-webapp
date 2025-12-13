import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi'; // Import back arrow icon
import '../../styles/question-management.css';

export default function QuestionManagement() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/questions');
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch questions');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/questions/${id}`);
      fetchQuestions();
    } catch (err) {
      setError('Failed to delete question');
    }
  };

  const handleAddNew = () => {
    navigate('/admin/questions/new');
  };

  const handleBackToDashboard = () => {
    navigate('/admin/dashboard');
  };

  if (loading) return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading questions...</p>
    </div>
  );

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="question-management">
      <div className="header-with-back">
        <button onClick={handleBackToDashboard} className="back-btn">
          <FiArrowLeft className="icon" /> Back to Dashboard
        </button>
        <h2>Manage Questions</h2>
      </div>
      
      <button onClick={handleAddNew} className="btn add-btn">Add New Question</button>
      
      {questions.length === 0 ? (
        <p className="no-questions">No questions found. Add your first question!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Options</th>
              <th>Correct Answer</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q._id}>
                <td>{q.question}</td>
                <td>
                  <ol>
                    {q.options.map((opt, i) => (
                      <li key={i}>{opt}</li>
                    ))}
                  </ol>
                </td>
                <td>{q.options[q.correctAnswer]}</td>
                <td className="actions-cell">
                  <button 
                    onClick={() => navigate(`/admin/questions/edit/${q._id}`)} 
                    className="btn edit-btn"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(q._id)}
                    className="btn delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}