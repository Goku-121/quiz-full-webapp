import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import Questions from '../common/Questions';
import '../../styles/quiz.css';

export default function Quiz() {
  const [trace, setTrace] = useState(0);
  const [result, setResult] = useState([]);       // user answers
  const [questionList, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [redirect, setRedirect] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { userId } = useUserContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      setRedirect(true);
    }
  }, [userId]);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/questions');
        setQuestions(response.data);
        setLoading(false);
      } catch {
        setError('Failed to load questions');
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  // Calculate points based on user's answers and correct answers
  const calculatePoints = (userAnswers, questions) => {
    let score = 0;
    userAnswers.forEach((answerIndex, i) => {
      if (answerIndex === questions[i]?.correctAnswer) {
        score += 10;
      }
    });
    return score;
  };

  // Save result to backend and then navigate to result page
  const saveResultAndNavigate = useCallback(async () => {
    try {
      const points = calculatePoints(result, questionList);
      const PASS_MARK = 40; // fixed pass mark

      const payload = {
        username: userId,
        points,
        attempts: result.length,  // dynamic attempts = answered questions count
        achieved: points >= PASS_MARK ? 'Pass' : 'Fail',
        answers: result,
      };

      await axios.post('http://localhost:5000/api/results', payload);
      navigate('/result');
    } catch (error) {
      alert('Failed to save quiz results: ' + error.response?.data?.message);
      setIsSaving(false);
    }
  }, [result, questionList, userId, navigate]);

  // When all questions answered, save result
  useEffect(() => {
    if (
      questionList.length > 0 &&
      result.length === questionList.length &&
      !isSaving
    ) {
      setIsSaving(true);
      saveResultAndNavigate();
    }
  }, [result, questionList, isSaving, saveResultAndNavigate]);

  const onChecked = (answerIndex) => {
    const newResult = [...result];
    newResult[trace] = answerIndex;
    setResult(newResult);
  };

  const onNext = () => {
    if (result[trace] === undefined) {
      alert('Please select an option');
      return;
    }
    if (trace < questionList.length - 1) setTrace(trace + 1);
  };

  const onPrev = () => {
    if (trace > 0) setTrace(trace - 1);
  };

  if (redirect) return <Navigate to="/" replace />;
  if (loading) return <div className="text-light">Loading questions...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (isSaving) return <div className="text-light">Saving results...</div>;

  return (
    <div className="container">
      <h1 className="title text-light">Quiz Application</h1>

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${((trace + 1) / questionList.length) * 100}%` }}
        ></div>
      </div>

      <Questions
        question={questionList[trace]}
        onChecked={onChecked}
        selectedAnswer={result[trace]}
        index={trace}
      />

      <div className="grid">
        {trace > 0 ? (
          <button className="btn prev" onClick={onPrev}>
            Prev
          </button>
        ) : (
          <div />
        )}
        <button
          className="btn next"
          onClick={onNext}
          disabled={result[trace] === undefined}
        >
          {trace === questionList.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
}
