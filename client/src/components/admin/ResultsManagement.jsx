import { useState, useEffect, useRef } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import '../../styles/ResultManagement.css';
import { FiTrash2, FiRotateCw } from 'react-icons/fi';

export default function ResultsManagement() {
  const [results, setResults] = useState([]);
  const [deletedResultsBackup, setDeletedResultsBackup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { adminToken, loading: authLoading } = useAdminAuth();
  const [countdown, setCountdown] = useState(10);
  const undoTimeoutRef = useRef(null);

  const fetchResults = async () => {
    try {
      const response = await axiosInstance.get('/results');
      setResults(response.data);
    } catch (err) {
      console.error('Fetch results error:', err);
      setError(err.response?.data?.message || 'Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this result?')) return;

    try {
      await axiosInstance.delete(`/results/${id}`);
      setResults(prev => prev.filter(result => result._id !== id));
    } catch (err) {
      console.error('Delete result error:', err);
      setError('Failed to delete result.');
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm('Are you sure you want to delete ALL results?')) return;

    try {
      setDeletedResultsBackup(results);
      await axiosInstance.delete('/results');
      setResults([]);
      
      // Start countdown
      setCountdown(10);
      if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
      
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setDeletedResultsBackup(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      undoTimeoutRef.current = timer;
    } catch (err) {
      console.error('Delete all results error:', err);
      setError('Failed to delete all results.');
    }
  };

  const handleUndoDeleteAll = async () => {
    if (!deletedResultsBackup) return;

    try {
      for (const result of deletedResultsBackup) {
        const { _id, ...rest } = result;
        await axiosInstance.post('/results', rest);
      }
      setResults(deletedResultsBackup);
      setDeletedResultsBackup(null);
      if (undoTimeoutRef.current) clearInterval(undoTimeoutRef.current);
    } catch (err) {
      console.error('Undo delete all error:', err);
      setError('Failed to restore deleted results.');
    }
  };

  useEffect(() => {
    if (!authLoading && adminToken) fetchResults();
    return () => {
      if (undoTimeoutRef.current) clearInterval(undoTimeoutRef.current);
    };
  }, [authLoading, adminToken]);

  if (loading) return (
    <div className="loading-results">
      <div className="spinner"></div>
    </div>
  );

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="results-management">
      <h2>Results Management</h2>

      <div className="action-group">
        {results.length > 0 && !deletedResultsBackup && (
          <button 
            onClick={handleDeleteAll} 
            className="delete-all-button"
          >
            <FiTrash2 className="button-icon" />
            Delete All Results
          </button>
        )}

        {deletedResultsBackup && (
          <div className="undo-container">
            <button
              onClick={handleUndoDeleteAll}
              className="undo-button"
            >
              <FiRotateCw className="button-icon spin-on-hover" />
              Undo Delete All ({countdown}s)
            </button>
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <p>No results found</p>
          {!deletedResultsBackup && (
            <button 
              onClick={fetchResults}
              className="refresh-button"
            >
              Refresh
            </button>
          )}
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Points</th>
                <th>Result</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map(result => (
                <tr key={result._id}>
                  <td>{result.username}</td>
                  <td>{result.points}</td>
                  <td>{result.achieved}</td>
                  <td>{new Date(result.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      onClick={() => handleDelete(result._id)} 
                      className="delete-button"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}