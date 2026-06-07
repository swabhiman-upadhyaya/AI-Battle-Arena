import React from 'react';
import ScoreBar from './ScoreBar';

const JudgePanel = React.memo(({ scores }) => {
  const winner = scores.solution_1_score >= scores.solution_2_score ? 1 : 2;
  const winnerScore = winner === 1 ? scores.solution_1_score : scores.solution_2_score;
  const loserScore  = winner === 1 ? scores.solution_2_score : scores.solution_1_score;
  const diff = winnerScore - loserScore;

  return (
    <div className="judge-panel animate-fade-slide">
      <div className="judge-header">
        <div className="judge-icon-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div>
          <div className="judge-title">AI Judge Verdict</div>
          <div className="judge-subtitle">Comparative analysis of both solutions</div>
        </div>
      </div>

      <div className="judge-scores">
        {/* Solution 1 */}
        <div className={`judge-score-row ${winner === 1 ? 'winner' : ''}`}>
          <div className="score-row-header">
            <div className="score-label">
              <div className={`score-dot blue`} />
              <span>Solution 1</span>
              {winner === 1 && <span className="winner-badge">Winner</span>}
            </div>
            <div className="score-number" style={{ color: '#5b8dee' }}>
              {scores.solution_1_score}<span className="score-unit">/100</span>
            </div>
          </div>
          <ScoreBar score={scores.solution_1_score} color="linear-gradient(90deg, #5b8dee, #7c6bf0)" />
        </div>

        {/* Solution 2 */}
        <div className={`judge-score-row ${winner === 2 ? 'winner' : ''}`}>
          <div className="score-row-header">
            <div className="score-label">
              <div className={`score-dot purple`} />
              <span>Solution 2</span>
              {winner === 2 && <span className="winner-badge">Winner</span>}
            </div>
            <div className="score-number" style={{ color: '#7c6bf0' }}>
              {scores.solution_2_score}<span className="score-unit">/100</span>
            </div>
          </div>
          <ScoreBar score={scores.solution_2_score} color="linear-gradient(90deg, #7c6bf0, #a78bfa)" />
        </div>
      </div>

      <div className="judge-verdict">
        <div className="verdict-icon">🏆</div>
        <div className="verdict-text">
          <strong>Solution {winner} wins</strong> by {diff} point{diff !== 1 ? 's' : ''}.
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
