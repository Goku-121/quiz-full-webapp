import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/RoleSelection.css'; 
import quizHeroImage from '../assets/quiz-hero.png';
export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="role-selection-container">
      {/* Navigation Bar */}
      <nav className="quiz-nav">
        <div className="nav-logo">QuizMaster</div>
        <div className="nav-links">
          <button onClick={() => navigate('/student')}>Student Resources</button>
          <button onClick={() => navigate('/admin-login')}>Teacher Portal</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome Students!</h1>
          <p className="hero-text">
            This is your quiz platform where you can test your knowledge and track your progress.
            Get ready to challenge yourself with our interactive quizzes!
          </p>
          
          <div className="cta-buttons">
            <button 
              className="cta-button student-btn"
              onClick={() => navigate('/student')}
            >
               Start Quiz {/*as Student */}
            </button>
            {/* <button 
              className="cta-button teacher-btn"
              onClick={() => navigate('/admin-login')}
            >
              Continue as Teacher
            </button> */}
          </div>
        </div>
        
        <div className="hero-image">
        <img src={quizHeroImage} alt="Students taking quiz" />
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2>Why Use Our Quiz Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Monitor your results and see your improvement over time.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>Timed Quizzes</h3>
            <p>Challenge yourself with timed quizzes to test your knowledge under pressure.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Earn Badges</h3>
            <p>Get recognition for your achievements with our badge system.</p>
          </div>
        </div>
      </div>
    </div>
  );
}