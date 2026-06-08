import React from 'react';

// Memoized to prevent re-renders when parent state changes un-related props.
// We use CSS transitions instead of setTimeout to trigger animation on mount.
const ScoreBar = React.memo(({ score, color }) => {
  return (
    <div className="h-1.5 bg-[var(--color-border-light)] rounded-full overflow-hidden">
      <div
        className="h-full w-0 rounded-full [animation:scoreBar_1.5s_cubic-bezier(0.4,0,0.2,1)_forwards] [animation-delay:0.2s]"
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
