import { useState } from 'react';

function AnimationControls({ onAnimationToggle, onSpeedChange, isAnimating }) {
  const [speed, setSpeed] = useState(1);
  const [selectedAnimation, setSelectedAnimation] = useState('dance');

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
    onSpeedChange(newSpeed);
  };

  const handleAnimationChange = (animationType) => {
    setSelectedAnimation(animationType);
    // 추가 애니메이션 타입 변경 로직
  };

  return (
    <div className="animation-controls">
      <div className="control-group">
        <button
          className={`control-btn primary ${isAnimating ? 'stop' : 'start'}`}
          onClick={onAnimationToggle}
          aria-label={isAnimating ? '춤 멈추기' : '춤 시작하기'}
        >
          {isAnimating ? '⏸️ 멈추기' : '▶️ 시작하기'}
        </button>
      </div>

      <div className="control-group">
        <label htmlFor="speed-slider" className="control-label">
          속도 조절
        </label>
        <div className="speed-controls">
          <input
            id="speed-slider"
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
            className="speed-slider"
            aria-label="애니메이션 속도"
          />
          <span className="speed-display">{speed}x</span>
        </div>
      </div>

      <div className="control-group">
        <label className="control-label">댄스 스타일</label>
        <div className="animation-buttons">
          <button
            className={`animation-btn ${selectedAnimation === 'dance' ? 'active' : ''}`}
            onClick={() => handleAnimationChange('dance')}
            aria-pressed={selectedAnimation === 'dance'}
          >
            🕺 기본 댄스
          </button>
          <button
            className={`animation-btn ${selectedAnimation === 'jump' ? 'active' : ''}`}
            onClick={() => handleAnimationChange('jump')}
            aria-pressed={selectedAnimation === 'jump'}
          >
            🦘 점프
          </button>
          <button
            className={`animation-btn ${selectedAnimation === 'spin' ? 'active' : ''}`}
            onClick={() => handleAnimationChange('spin')}
            aria-pressed={selectedAnimation === 'spin'}
          >
            🌀 회전
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnimationControls;