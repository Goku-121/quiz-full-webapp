import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import '../../styles/quiz.css';

export default function Main() {
  const inputRef = useRef(null);
  const { setUserId } = useUserContext();

  function startQuiz() {
    const inputValue = inputRef.current?.value;
    const isValid = /^\d{12}$/.test(inputValue); // ✅ Checks for exactly 12 digits

    if (isValid) {
      setUserId(inputValue);
    } else {
      alert("Please enter a valid 12-digit Student ID");
    }
  }

  return (
    <div className='container'>
      <h1 className='title text-light'>Quiz Application</h1>
      
      <ol>
        <li>You will be asked 10 questions one after another.</li>
        <li>10 points is awarded for the correct answer.</li>
        <li>Each question has three options. You can choose only one option.</li>
        <li>You can review and change answers before the quiz finishes.</li>
        <li>The result will be declared at the end of the quiz.</li>
      </ol>

      <form onSubmit={e => e.preventDefault()}>
        <input 
          ref={inputRef} 
          className="userid" 
          type="text" 
          placeholder='Enter 12-digit Student ID*' 
          maxLength={12}
          required 
        />
      </form>

      <div className='start'>
        <Link className='btn' to={'/quiz'} onClick={startQuiz}>Start Quiz</Link>
      </div>
    </div>
  );
}
