import React, { useState } from 'react';
import MarkdownRenderer from '../MarkdownRenderer';

const SolutionCard = React.memo(({ title, content, accentColor, index, score }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div 
      className="bg-[var(--color-bg-card)] border border-[var(--color-border-light)] rounded-2xl overflow-hidden shadow-[var(--shadow-sm)] transition-shadow transition-colors duration-200 hover:shadow-[var(--shadow-md)] hover:border-[var(--color-border-medium)] [animation:fadeSlideIn_0.45s_cubic-bezier(0.4,0,0.2,1)_both]" 
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div 
        className="flex items-center justify-between px-[1.1rem] py-[0.85rem] border-b border-[var(--color-border-light)] cursor-pointer select-none bg-[var(--color-bg-tertiary)] transition-colors duration-200 hover:bg-[#e8eaee]" 
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-[0.7rem]">
          <div className="w-[30px] h-[30px] rounded-[var(--radius-sm)] flex items-center justify-center shrink-0" style={{ background: accentColor }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <div>
            <div className="text-[0.88rem] font-[650] text-[var(--color-text-primary)]">{title}</div>
            <div className="text-[0.73rem] text-[var(--color-text-muted)] mt-[1px]">AI-generated response</div>
          </div>
        </div>
        <div className="flex items-center gap-[0.7rem]">
          {score !== undefined && (
            <div className="flex items-baseline gap-[1px] font-bold" style={{ color: accentColor }}>
              <span className="text-[1.05rem]">{score}</span>
              <span className="text-[0.7rem] opacity-65 font-medium">/100</span>
            </div>
          )}
          <button className="w-[26px] h-[26px] rounded-[var(--radius-sm)] border-none bg-transparent text-[var(--color-text-muted)] flex items-center justify-center cursor-pointer transition-all duration-200">
            <svg 
              className={`transition-transform duration-200 ease-in-out ${expanded ? 'rotate-180' : ''}`}
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-[1rem_1.1rem] max-h-[420px] overflow-y-auto [animation:fadeIn_0.3s_ease_both]">
          <MarkdownRenderer content={content} />
        </div>
      )}
    </div>
  );
});

SolutionCard.displayName = 'SolutionCard';

export default SolutionCard;
