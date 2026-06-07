import React, { useState } from 'react';
import MarkdownRenderer from '../MarkdownRenderer';

const SolutionCard = React.memo(({ title, content, accentColor, index, score }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={`solution-card animate-fade-slide`} style={{ animationDelay: `${index * 0.12}s` }}>
      <div className="solution-card-header" onClick={() => setExpanded(e => !e)}>
        <div className="solution-card-title-row">
          <div className="solution-avatar" style={{ background: accentColor }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <div>
            <div className="solution-title">{title}</div>
            <div className="solution-meta">AI-generated response</div>
          </div>
        </div>
        <div className="solution-card-actions">
          {score !== undefined && (
            <div className="inline-score" style={{ color: accentColor }}>
              <span className="inline-score-num">{score}</span>
              <span className="inline-score-label">/100</span>
            </div>
          )}
          <button className={`expand-btn ${expanded ? 'expanded' : ''}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
        </div>
      </div>

      {expanded && (
        <div className="solution-card-body animate-fade">
          <MarkdownRenderer content={content} />
        </div>
      )}
    </div>
  );
});

SolutionCard.displayName = 'SolutionCard';

export default SolutionCard;
