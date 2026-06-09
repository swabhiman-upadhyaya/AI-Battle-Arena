import React, { useRef, useEffect } from 'react';
import SolutionCard from './SolutionCard';
import JudgePanel from './JudgePanel';
import BattleInput from './BattleInput';
import { SUGGESTIONS } from '../domain/constants';

// ─── Loading Dots ─────────────────────────────────────────────────────────────
const LoadingDots = () => (
  <div className="flex gap-[3px] items-center [&>span]:w-[5px] [&>span]:h-[5px] [&>span]:rounded-full [&>span]:bg-[var(--color-accent-blue)] [&>span]:[animation:pulse-dot_1.2s_ease_infinite] [&>span:nth-child(2)]:[animation-delay:0.2s] [&>span:nth-child(3)]:[animation-delay:0.4s]">
    <span />
    <span />
    <span />
  </div>
);

// ─── Message Bubble ───────────────────────────────────────────────────────────
const UserMessage = ({ text }) => (
  <div className="flex items-start justify-end gap-[0.65rem] [animation:fadeSlideIn_0.45s_cubic-bezier(0.4,0,0.2,1)_both]">
    <div className="bg-gradient-to-br from-[#5b8dee] to-[#6d7de8] text-white rounded-[20px_20px_6px_20px] p-[0.75rem_1.1rem] max-w-[85%] sm:max-w-[520px] text-[0.9rem] leading-[1.55] shadow-[0_3px_10px_rgba(91,141,238,0.25)]">
      <span className="break-words">{text}</span>
    </div>
    <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-[#5b8dee] to-[#7c6bf0] flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(91,141,238,0.3)] mt-[2px]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    </div>
  </div>
);

// ─── Results Section ──────────────────────────────────────────────────────────
const ResultsSection = ({ data }) => (
  <div className="flex flex-col gap-4 w-full">
    <div className="flex items-center gap-[0.55rem] text-[0.83rem] text-[var(--color-text-muted)] pl-1">
      <div className="text-[var(--color-accent-blue)] text-[0.9rem]">✦</div>
      <span>Here are two solutions to your problem, evaluated by our AI judge.</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SolutionCard
        title="Solution 1"
        content={data.solution_1}
        accentColor="#5b8dee"
        index={0}
        score={data.judge_recommendation.solution_1_score}
      />
      <SolutionCard
        title="Solution 2"
        content={data.solution_2}
        accentColor="#7c6bf0"
        index={1}
        score={data.judge_recommendation.solution_2_score}
      />
    </div>

    <JudgePanel scores={data.judge_recommendation} />
  </div>
);

const ArenaLayout = ({
  messages,
  input,
  loading,
  hasStarted,
  handleInputChange,
  handleKeyDown,
  submitQuery,
}) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-bg-primary)]">
      {/* ── Sidebar ── */}
      <aside className="hidden md:flex w-[240px] min-w-[240px] bg-[var(--color-bg-secondary)] border-r border-[var(--color-border-light)] flex-col p-0 shadow-[1px_0_8px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-[0.65rem] p-[1.25rem_1.2rem_1rem] border-b border-[var(--color-border-light)]">
          <div className="w-[34px] h-[34px] rounded-[var(--radius-md)] bg-gradient-to-br from-[#5b8dee] to-[#7c6bf0] flex items-center justify-center shadow-[0_3px_8px_rgba(91,141,238,0.3)] shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <span className="text-[0.88rem] font-[700] text-[var(--color-text-primary)] tracking-[-0.01em] leading-[1.2]">AI Battle Arena</span>
        </div>

        <nav className="flex-1 p-[1rem_0.75rem] flex flex-col gap-[2px]">
          <div className="text-[0.68rem] font-[600] text-[var(--color-text-placeholder)] uppercase tracking-[0.1em] px-[0.55rem] mb-[0.4rem]">Menu</div>
          <button className="flex items-center gap-[0.65rem] p-[0.6rem_0.75rem] rounded-[var(--radius-md)] border-none text-[0.875rem] font-['Inter',sans-serif] cursor-pointer transition-all duration-200 text-left w-full bg-[var(--color-accent-blue-light)] text-[var(--color-accent-blue)] font-[600] [&>svg]:stroke-[var(--color-accent-blue)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>Chat</span>
          </button>
          <button className="flex items-center gap-[0.65rem] p-[0.6rem_0.75rem] rounded-[var(--radius-md)] border-none bg-transparent text-[var(--color-text-secondary)] text-[0.875rem] font-[500] font-['Inter',sans-serif] cursor-pointer transition-all duration-200 text-left w-full hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span>History</span>
          </button>
          <button className="flex items-center gap-[0.65rem] p-[0.6rem_0.75rem] rounded-[var(--radius-md)] border-none bg-transparent text-[var(--color-text-secondary)] text-[0.875rem] font-[500] font-['Inter',sans-serif] cursor-pointer transition-all duration-200 text-left w-full hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
            </svg>
            <span>Arena</span>
          </button>
          <button className="flex items-center gap-[0.65rem] p-[0.6rem_0.75rem] rounded-[var(--radius-md)] border-none bg-transparent text-[var(--color-text-secondary)] text-[0.875rem] font-[500] font-['Inter',sans-serif] cursor-pointer transition-all duration-200 text-left w-full hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>About</span>
          </button>
        </nav>

        <div className="p-[1rem_1.2rem] border-t border-[var(--color-border-light)]">
          <div className="flex items-center gap-2 bg-[var(--color-bg-tertiary)] border border-[var(--color-border-light)] rounded-full px-[0.8rem] py-[0.4rem] text-[0.74rem] font-[500] text-[var(--color-text-muted)]">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-green)] [animation:pulse-dot_2s_ease_infinite] shrink-0" />
            <span>GPT-4 vs Claude 3.5</span>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[var(--color-bg-primary)] min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between p-[0.75rem_1rem] md:p-[0.9rem_1.75rem] bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-light)] shadow-[var(--shadow-sm)] shrink-0">
          <div className="flex items-baseline gap-[0.5rem] md:gap-[0.75rem]">
            <h1 className="text-[1rem] md:text-[1.05rem] font-[700] text-[var(--color-text-primary)] tracking-[-0.01em]">AI Battle Arena</h1>
            <span className="hidden sm:inline text-[0.78rem] text-[var(--color-text-muted)] font-[400]">Compare · Evaluate · Decide</span>
          </div>
          <div className="flex items-center gap-[0.75rem]">
            <div className="flex items-center gap-[0.45rem] bg-[var(--color-accent-green-light)] border border-[#b7e4cc] rounded-full px-[0.75rem] py-[0.3rem] text-[0.75rem] font-[500] text-[var(--color-accent-green)]">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-green)] [animation:pulse-dot_1.5s_ease_infinite]" />
              <span>2 Models Ready</span>
            </div>
            <button className="w-[34px] h-[34px] rounded-[var(--radius-md)] border border-[var(--color-border-light)] bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-medium)]" title="New chat" onClick={() => window.location.reload()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </header>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto p-[1rem] md:p-[1.75rem] flex flex-col">
          {!hasStarted ? (
            /* Welcome state */
            <div className="flex-1 flex items-center justify-center flex-col gap-6 md:gap-8 relative min-h-[60vh] [animation:fadeIn_0.3s_ease_both]">
              <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-[radial-gradient(circle,rgba(91,141,238,0.06)_0%,rgba(124,107,240,0.04)_50%,transparent_70%)] pointer-events-none" />
              <div className="text-center max-w-[520px] relative z-10 px-4">
                <div className="inline-flex items-center gap-[0.4rem] bg-[var(--color-accent-blue-light)] border border-[#c5d9fb] rounded-full p-[0.3rem_0.85rem] text-[0.75rem] font-[600] text-[var(--color-accent-blue)] mb-[1.1rem] tracking-[0.01em]">⚡ Battle Mode Active</div>
                <h2 className="text-[1.5rem] md:text-[2rem] font-[800] text-[var(--color-text-primary)] tracking-[-0.03em] mb-[0.65rem] leading-[1.2]">Ask any coding question</h2>
                <p className="text-[0.85rem] md:text-[0.93rem] text-[var(--color-text-muted)] leading-[1.65] mb-[1.75rem]">
                  Two AI models will compete to give you the best answer.<br className="hidden md:block" />
                  An AI judge then scores and picks the winner.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTIONS.map((s, i) => (
                    <button key={i} className="flex items-center gap-[0.4rem] p-[0.5rem_0.9rem] bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-full text-[var(--color-text-secondary)] text-[0.8rem] font-[500] font-['Inter',sans-serif] cursor-pointer transition-all duration-200 shadow-[var(--shadow-sm)] hover:bg-[var(--color-accent-blue-light)] hover:border-[#c5d9fb] hover:text-[var(--color-accent-blue)] hover:-translate-y-[1px] hover:shadow-[var(--shadow-md)]" onClick={() => submitQuery(s)}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="9 18 15 12 9 6"/>
                      </svg>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Messages */
            <div className="flex flex-col gap-6 w-full max-w-[960px] mx-auto">
              {messages.map((msg, i) =>
                msg.type === 'user' ? (
                  <UserMessage key={i} text={msg.text} />
                ) : (
                  <ResultsSection key={i} data={msg.data} />
                )
              )}
              {loading && (
                <div className="flex items-center gap-[0.9rem] p-[1rem_1.1rem] bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] max-w-[340px] [animation:fadeIn_0.3s_ease_both]">
                  <div className="flex relative w-[52px] shrink-0">
                    <div className="w-[30px] h-[30px] rounded-full flex items-center justify-center border-2 border-[var(--color-bg-secondary)] absolute bg-[#5b8dee] left-0 z-[2]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                      </svg>
                    </div>
                    <div className="w-[30px] h-[30px] rounded-full flex items-center justify-center border-2 border-[var(--color-bg-secondary)] absolute bg-[#7c6bf0] left-[18px] z-[1]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-[0.6rem] text-[0.83rem] text-[var(--color-text-muted)]">
                    <span>Both AI models are generating responses</span>
                    <LoadingDots />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input area */}
        <BattleInput
          input={input}
          loading={loading}
          handleInputChange={handleInputChange}
          handleKeyDown={handleKeyDown}
          submitQuery={submitQuery}
        />
      </main>
    </div>
  );
};

export default ArenaLayout;
