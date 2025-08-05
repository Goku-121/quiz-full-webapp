import { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance'; // ✅ USE shared axios instance

export default function useQuestions(segment = null) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const url = segment
          ? `/questions?segment=${segment}`
          : `/questions`;
        const { data } = await axiosInstance.get(url);
        setQuestions(data);
      } catch (err) {
        setError('Failed to fetch questions');
        console.error('Fetch Questions Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [segment]);

  return { questions, loading, error };
}
