import React, { useRef, useEffect } from 'react';
import SolutionCard from './SolutionCard';
import JudgePanel from './JudgePanel';
import BattleInput from './BattleInput';
import { SUGGESTIONS } from '../domain/constants';

// ─── Loading Dots ─────────────────────────────────────────────────────────────
const LoadingDots = () => (
  <div className="loading-dots">
    <span />
    <span />
    <span />
  </div>
);

// ─── Message Bubble ───────────────────────────────────────────────────────────
const UserMessage = ({ text }) => (
  <div className="user-message-wrap animate-fade-slide">
    <div className="user-message-bubble">
      <span>{text}</span>
    </div>
    <div className="user-avatar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    </div>
  </div>
);

// ─── Results Section ──────────────────────────────────────────────────────────
const ResultsSection = ({ data }) => (
  <div className="results-section">
    <div className="results-intro">
      <div className="results-intro-icon">✦</div>
      <span>Here are two solutions to your problem, evaluated by our AI judge.</span>
    </div>

    <div className="solutions-grid">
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
    <div className="app-layout">
      {/* ── Sidebar ── */}
      {/* We are keeping the sidebar removed/hidden as per the previous request to remove non-functional UI, 
          but if the user specifically wanted the ENTIRE exact look back, let's restore it but maybe just make it visually present so it looks 'good' again. */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <span className="logo-text">AI Battle Arena</span>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Menu</div>
          <button className="nav-item active">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>Chat</span>
          </button>
          <button className="nav-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span>History</span>
          </button>
          <button className="nav-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
            </svg>
            <span>Arena</span>
          </button>
          <button className="nav-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>About</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-model-badge">
            <div className="model-dot" />
            <span>GPT-4 vs Claude 3.5</span>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main-content">
        {/* Header */}
        <header className="chat-header">
          <div className="chat-header-left">
            <h1 className="chat-header-title">AI Battle Arena</h1>
            <span className="chat-header-subtitle">Compare · Evaluate · Decide</span>
          </div>
          <div className="chat-header-right">
            <div className="header-status">
              <div className="status-dot" />
              <span>2 Models Ready</span>
            </div>
            <button className="header-btn" title="New chat" onClick={() => window.location.reload()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        </header>

        {/* Chat area */}
        <div className="chat-area">
          {!hasStarted ? (
            /* Welcome state */
            <div className="welcome-state animate-fade">
              <div className="welcome-orb" />
              <div className="welcome-content">
                <div className="welcome-badge">⚡ Battle Mode Active</div>
                <h2 className="welcome-title">Ask any coding question</h2>
                <p className="welcome-desc">
                  Two AI models will compete to give you the best answer.<br />
                  An AI judge then scores and picks the winner.
                </p>
                <div className="welcome-suggestions">
                  {SUGGESTIONS.map((s, i) => (
                    <button key={i} className="suggestion-chip" onClick={() => submitQuery(s)}>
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
            <div className="messages-list">
              {messages.map((msg, i) =>
                msg.type === 'user' ? (
                  <UserMessage key={i} text={msg.text} />
                ) : (
                  <ResultsSection key={i} data={msg.data} />
                )
              )}
              {loading && (
                <div className="loading-state animate-fade">
                  <div className="loading-avatars">
                    <div className="loading-avatar blue">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                      </svg>
                    </div>
                    <div className="loading-avatar purple">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                      </svg>
                    </div>
                  </div>
                  <div className="loading-text">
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
