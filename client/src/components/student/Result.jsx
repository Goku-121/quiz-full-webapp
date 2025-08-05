import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import '../../styles/result.css';

export default function ResultTable() {
  const [results, setResults] = useState([]); // Changed from 'data' to 'results'
  const navigate = useNavigate();
  const { userId } = useUserContext();

  const fetchResults = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/results?username=${userId}`);
      setResults(response.data);
    } catch (err) {
      console.error('Failed to load results', err);
    }
  }, [userId]);

  useEffect(() => {
    if (userId) fetchResults();
  }, [userId, fetchResults]);

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="container">
      <h1 className="title text-light">Your Quiz History</h1>
      <button className="btn restart-btn" onClick={handleRestart}>Restart Quiz</button>
      
      <table>
        <thead className='table-header'>
          <tr className='table-row'>
            <td>Date</td>
            <td>Attempts</td>
            <td>Points</td>
            <td>Result</td>
          </tr>
        </thead>
        <tbody>
          {(!results || results.length === 0) ? (
            <tr><td colSpan={4}>No Quiz Results Found</td></tr>
          ) : (
            results.map((result) => (
              <tr className='table-body' key={result._id}>
                <td>{new Date(result.createdAt).toLocaleDateString()}</td>
                <td>{result.attempts}</td>
                <td>{result.points}</td>
                <td>{result.achieved}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}