import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import '../../styles/QuizMain.css'; 
import quizSection from '../assets/quiz section.jpg'
export default function Main() {
  const inputRef = useRef(null);
  const { setUserId } = useUserContext();

  function startQuiz() {
    const inputValue = inputRef.current?.value;
    const isValid = /^\d{12}$/.test(inputValue);

    if (isValid) {
      setUserId(inputValue);
    } else {
      alert("Please enter a valid 12-digit Student ID");
    }
  }

  return (
    <div className='quiz-main-container'>
      <div className='quiz-hero-section'>
        <div className='quiz-hero-content'>
          <h1>Test Your Knowledge</h1>
          <p className='hero-subtitle'>Challenge yourself with our interactive quiz</p>
          
          <div className='quiz-features'>
            <div className='feature-card'>
              <div className='feature-icon'>📝</div>
              <h3>10 Questions</h3>
              <p>Carefully crafted to test your understanding</p>
            </div>
            <div className='feature-card'>
              <div className='feature-icon'>⏱️</div>
              <h3>Timed</h3>
              <p>Challenge yourself against the clock</p>
            </div>
            <div className='feature-card'>
              <div className='feature-icon'>🏆</div>
              <h3>Get Certified</h3>
              <p>Earn a certificate upon completion</p>
            </div>
          </div>
        </div>
        <div className='quiz-hero-image'>
          <img src={quizSection} alt="Person taking a quiz" />
        </div>
      </div>

      <div className='quiz-instructions'>
        <h2>Instructions and Rules for the Quiz</h2>
        <ol className='instruction-list'>
          <li>You will be asked 10 questions one after another</li>
          <li>10 points awarded for each correct answer</li>
          <li>Each question has multiple options (choose one)</li>
          <li>Review and change answers before submitting</li>
          <li>Immediate results with performance analysis</li>
        </ol>

        <div className='id-input-section'>
          <h3>Ready to Begin?</h3>
          <form onSubmit={e => e.preventDefault()}>
            <input 
              ref={inputRef}
              className="student-id-input" 
              type="text" 
              placeholder='Enter 12-digit Student ID' 
              maxLength={12}
              required 
            />
            <p className='input-note'>* Required field for tracking your progress</p>
          </form>

          <Link 
            className='start-quiz-btn' 
            to={'/quiz'} 
            onClick={startQuiz}
          >
            Start Quiz Now
            <span className='arrow-icon'>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}