import axios from 'axios';
import React, { useEffect, useState, useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import Questions from '../common/Questions';
import Timer from '../common/Timer';
import '../../styles/QuizMain.css';

export default function Quiz() {
  // State management
  const [trace, setTrace] = useState(0);
  const [result, setResult] = useState([]);
  const [questionList, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [redirect, setRedirect] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(30);

  // Hooks and context
  const { userId } = useUserContext();
  const navigate = useNavigate();

  // Fetch initial data
  useEffect(() => {
    if (!userId) setRedirect(true);
    
    const fetchData = async () => {
      try {
        const [questionsRes, timerRes] = await Promise.all([
          axios.get('http://localhost:5000/api/questions'),
          axios.get('http://localhost:5000/api/settings/timer')
        ]);
        
        setQuestions(questionsRes.data);
        setTimerMinutes(timerRes.data.minutes);
      } catch (err) {
        setError('Failed to load quiz data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  // Quiz logic
  const calculatePoints = useCallback((userAnswers, questions) => {
    return userAnswers.reduce((score, answerIndex, i) => {
      return score + (answerIndex === questions[i]?.correctAnswer ? 10 : 0);
    }, 0);
  }, []);

  const saveResultAndNavigate = useCallback(async () => {
    setIsSaving(true);
    try {
      const points = calculatePoints(result, questionList);
      const payload = {
        username: userId,
        points,
        attempts: result.length,
        achieved: points >= 40 ? 'Pass' : 'Fail',
        answers: result,
      };

      await axios.post('http://localhost:5000/api/results', payload);
      navigate('/result');
    } catch (err) {
      alert(`Failed to save results: ${err.response?.data?.message || err.message}`);
      setIsSaving(false);
    }
  }, [result, questionList, userId, navigate, calculatePoints]);

  // Auto-submit when all questions answered or time expires
  useEffect(() => {
    if (questionList.length > 0 && result.length === questionList.length && !isSaving) {
      saveResultAndNavigate();
    }
  }, [result, questionList, isSaving, saveResultAndNavigate]);

  // Question navigation
  const onChecked = (answerIndex) => {
    setResult(prev => {
      const newResult = [...prev];
      newResult[trace] = answerIndex;
      return newResult;
    });
  };

  const onNext = () => {
    if (result[trace] === undefined) return alert('Please select an option');
    if (trace < questionList.length - 1) setTrace(trace + 1);
  };

  const onPrev = () => trace > 0 && setTrace(trace - 1);

  // Render states
  if (redirect) return <Navigate to="/" replace />;
  if (loading) return <div className="text-light">Loading questions...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (isSaving) return <div className="text-light">Saving results...</div>;

  return (
    <div className="container">
      <h1 className="title text-light">Quiz Application</h1>

      {!quizStarted ? (
        <div className="quiz-start-screen">
          <h2>Quiz Instructions</h2>
          <p>Time Limit: {timerMinutes} minutes</p>
          <p>Total Questions: {questionList.length}</p>
          <button 
            className="btn start-btn" 
            onClick={() => setQuizStarted(true)}
          >
            Start Quiz
          </button>
        </div>
      ) : (
        <>
          <div className="quiz-header">
            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${((trace + 1) / questionList.length) * 100}%` }}
              />
            </div>
            <Timer 
              minutes={timerMinutes} 
              onTimeExpired={saveResultAndNavigate} 
              isRunning={quizStarted}
            />
          </div>

          <Questions
            question={questionList[trace]}
            onChecked={onChecked}
            selectedAnswer={result[trace]}
            index={trace}
          />

          <div className="grid">
            {trace > 0 && (
              <button className="btn prev" onClick={onPrev}>
                Prev
              </button>
            )}
            <button
              className="btn next"
              onClick={onNext}
              disabled={result[trace] === undefined}
            >
              {trace === questionList.length - 1 ? 'Finish' : 'Next'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}