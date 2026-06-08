import React from 'react';
import ScoreBar from './ScoreBar';

const JudgePanel = React.memo(({ scores }) => {
  const winner = scores.solution_1_score >= scores.solution_2_score ? 1 : 2;
  const winnerScore = winner === 1 ? scores.solution_1_score : scores.solution_2_score;
  const loserScore  = winner === 1 ? scores.solution_2_score : scores.solution_1_score;
  const diff = winnerScore - loserScore;

  return (
    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-2xl overflow-hidden shadow-[var(--shadow-sm)] [animation:fadeSlideIn_0.45s_cubic-bezier(0.4,0,0.2,1)_both]">
      <div className="flex items-center gap-[0.8rem] px-5 py-4 border-b border-[var(--color-border-light)] bg-gradient-to-r from-[#f8f9ff] to-[var(--color-bg-secondary)]">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#5b8dee] to-[#7c6bf0] flex items-center justify-center text-white shadow-[0_3px_8px_rgba(91,141,238,0.3)] shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div>
          <div className="text-[0.92rem] font-bold text-[var(--color-text-primary)] tracking-tight">AI Judge Verdict</div>
          <div className="text-[0.73rem] text-[var(--color-text-muted)] mt-[1px]">Comparative analysis of both solutions</div>
        </div>
      </div>

      <div className="px-5 py-[1.1rem] flex flex-col gap-4">
        {/* Solution 1 */}
        <div className={`px-4 py-[0.85rem] rounded-xl border transition-colors duration-200 ${winner === 1 ? 'bg-[#fafbff] border-[#c5d9fb]' : 'bg-[var(--color-bg-tertiary)] border-[var(--color-border-light)]'}`}>
          <div className="flex items-center justify-between mb-[0.6rem]">
            <div className="flex items-center gap-2 text-[0.85rem] font-medium text-[var(--color-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[#5b8dee]" />
              <span>Solution 1</span>
              {winner === 1 && <span className="bg-gradient-to-r from-[#5b8dee] to-[#7c6bf0] text-white text-[0.65rem] font-bold px-2 py-[0.15rem] rounded-full uppercase tracking-wider">Winner</span>}
            </div>
            <div className="text-[1.25rem] font-[800] tracking-tight" style={{ color: '#5b8dee' }}>
              {scores.solution_1_score}<span className="text-[0.72rem] font-medium opacity-55 ml-[1px]">/100</span>
            </div>
          </div>
          <ScoreBar score={scores.solution_1_score} color="linear-gradient(90deg, #5b8dee, #7c6bf0)" />
        </div>

        {/* Solution 2 */}
        <div className={`px-4 py-[0.85rem] rounded-xl border transition-colors duration-200 ${winner === 2 ? 'bg-[#fafbff] border-[#c5d9fb]' : 'bg-[var(--color-bg-tertiary)] border-[var(--color-border-light)]'}`}>
          <div className="flex items-center justify-between mb-[0.6rem]">
            <div className="flex items-center gap-2 text-[0.85rem] font-medium text-[var(--color-text-secondary)]">
              <div className="w-2 h-2 rounded-full bg-[#7c6bf0]" />
              <span>Solution 2</span>
              {winner === 2 && <span className="bg-gradient-to-r from-[#5b8dee] to-[#7c6bf0] text-white text-[0.65rem] font-bold px-2 py-[0.15rem] rounded-full uppercase tracking-wider">Winner</span>}
            </div>
            <div className="text-[1.25rem] font-[800] tracking-tight" style={{ color: '#7c6bf0' }}>
              {scores.solution_2_score}<span className="text-[0.72rem] font-medium opacity-55 ml-[1px]">/100</span>
            </div>
          </div>
          <ScoreBar score={scores.solution_2_score} color="linear-gradient(90deg, #7c6bf0, #a78bfa)" />
        </div>
      </div>

      <div className="flex items-start gap-[0.65rem] mx-5 mb-[1.1rem] px-4 py-[0.85rem] bg-[var(--color-accent-blue-light)] border border-[#c5d9fb] rounded-xl text-[0.84rem] text-[var(--color-text-secondary)]">
        <div className="text-[1.1rem] shrink-0 mt-[1px]">🏆</div>
        <div>
          <strong className="text-[var(--color-text-primary)]">Solution {winner} wins</strong> by {diff} point{diff !== 1 ? 's' : ''}.
          {diff === 0 && ' Both solutions are equally strong!'}
          {diff > 0 && diff <= 5 && ' Very close match — both are excellent.'}
          {diff > 5 && diff <= 15 && ' Solution 1 offers a more comprehensive coverage with edge cases and multiple approaches.'}
          {diff > 15 && ' A clear performance advantage with better coverage and readability.'}
        </div>
      </div>
    </div>
  );
});

JudgePanel.displayName = 'JudgePanel';

export default JudgePanel;
