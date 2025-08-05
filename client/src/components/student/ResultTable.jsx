import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/result.css';
import { useUserContext } from '../../contexts/UserContext';

export default function ResultTable() {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const { userId } = useUserContext(); // ✅ Get user ID from context

  const fetchResults = useCallback(async () => {
    if (!userId) return;

    try {
      const response = await axios.get(`http://localhost:5000/api/results?username=${userId}`);
      setResults(response.data);
    } catch (err) {
      console.error('Failed to load results:', err);
    }
  }, [userId]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="container">
      <h1 className="title text-light">Your Quiz History</h1>
      <button className="btn restart-btn" onClick={handleRestart}>Restart Quiz</button>

      <table>
        <thead className="table-header">
          <tr className="table-row">
            <td>Username</td>
            <td>Date</td>
            <td>Attempts</td>
            <td>Points</td>
            <td>Result</td>
          </tr>
        </thead>
        <tbody>
          {results.length === 0 ? (
            <tr><td colSpan={5}>No Quiz Results Found</td></tr>
          ) : (
            results.map(result => (
              <tr className="table-body" key={result._id}>
                <td>{result.username}</td>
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
