import { useState, useEffect } from 'react';

export function useAnimation(duration = 2000) {
  const [isActive, setIsActive] = useState(true);
  const [currentAnimation, setCurrentAnimation] = useState('dance');

  const toggleAnimation = () => {
    setIsActive(prev => !prev);
  };

  const changeAnimation = (animationType) => {
    setCurrentAnimation(animationType);
  };

  useEffect(() => {
    if (!isActive) return;

    const animations = ['dance', 'jump', 'spin', 'wiggle'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % animations.length;
      setCurrentAnimation(animations[currentIndex]);
    }, duration);

    return () => clearInterval(interval);
  }, [isActive, duration]);

  return {
    isActive,
    currentAnimation,
    toggleAnimation,
    changeAnimation
  };
}