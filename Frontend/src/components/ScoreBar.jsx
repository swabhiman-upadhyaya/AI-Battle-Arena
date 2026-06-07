import React from 'react';

// Memoized to prevent re-renders when parent state changes un-related props.
// We use CSS transitions instead of setTimeout to trigger animation on mount.
const ScoreBar = React.memo(({ score, color }) => {
  return (
    <div className="score-bar-track">
      <div
        className="score-bar-fill animate-score-bar"
        style={{
          '--target-width': `${score}%`,
          background: color,
        }}
      />
    </div>
  );
});

ScoreBar.displayName = 'ScoreBar';

export default ScoreBar;
