import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const Timer = ({ minutes, onTimeExpired, isRunning = true }) => {
  const [timeLeft, setTimeLeft] = useState(minutes * 60); // Convert minutes to seconds

  useEffect(() => {
    setTimeLeft(minutes * 60); // Reset when minutes prop changes
  }, [minutes]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeExpired();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, onTimeExpired]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className={`timer ${timeLeft <= 60 ? 'timer-warning' : ''}`}>
      <span className="timer-icon">⏱️</span>
      {formatTime(timeLeft)}
    </div>
  );
};

Timer.propTypes = {
  minutes: PropTypes.number.isRequired,
  onTimeExpired: PropTypes.func.isRequired,
  isRunning: PropTypes.bool,
};

export default Timer;