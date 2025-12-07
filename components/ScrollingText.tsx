import React from 'react';

interface ScrollingTextProps {
  children: React.ReactNode;
  speed?: 'slow' | 'normal' | 'fast';
}

const ScrollingText: React.FC<ScrollingTextProps> = ({ children, speed = 'normal' }) => {
  const getAnimationDuration = () => {
    switch (speed) {
      case 'slow':
        return '30s';
      case 'fast':
        return '10s';
      case 'normal':
      default:
        return '20s';
    }
  };

  return (
    <div className="scrolling-text-container">
      <div className="scrolling-text-content" style={{ animationDuration: getAnimationDuration() }}>
        {children}
      </div>
    </div>
  );
};

export default ScrollingText;
