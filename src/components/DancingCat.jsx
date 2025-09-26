import { useState, useEffect } from 'react';
import catImage from '../assets/images/cat.svg';
import AnimationControls from './AnimationControls';
import '../styles/animations.css';

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [currentAnimation, setCurrentAnimation] = useState('dancing');

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const handleSpeedChange = (newSpeed) => {
    setAnimationSpeed(newSpeed);
  };

  const handleKeyPress = (e) => {
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      toggleAnimation();
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  return (
    <div className="dancing-cat-container">
      <div className="title">
        <h1>🐱 춤추는 고양이 🐱</h1>
        <p>귀여운 고양이가 춤을 춰요!</p>
        <p className="keyboard-hint">스페이스바로 춤을 멈추거나 시작할 수 있어요!</p>
      </div>

      <div
        className="cat-wrapper"
        style={{
          animationDuration: `${2 / animationSpeed}s`
        }}
      >
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`dancing-cat ${isAnimating ? currentAnimation : 'paused'}`}
          style={{
            animationDuration: `${2 / animationSpeed}s`
          }}
          onClick={toggleAnimation}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleAnimation();
            }
          }}
          aria-label={isAnimating ? '춤추는 고양이 - 클릭해서 멈추기' : '멈춘 고양이 - 클릭해서 춤추기'}
        />
      </div>

      <AnimationControls
        onAnimationToggle={toggleAnimation}
        onSpeedChange={handleSpeedChange}
        isAnimating={isAnimating}
      />

      <div className="fun-facts">
        <div className="fact-item">
          <span className="emoji">🎵</span>
          <span>고양이가 음악에 맞춰 춤을 춰요!</span>
        </div>
        <div className="fact-item">
          <span className="emoji">✨</span>
          <span>속도를 조절해서 다양한 리듬을 즐겨보세요!</span>
        </div>
      </div>
    </div>
  );
}

export default DancingCat;