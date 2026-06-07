import React, { useRef } from 'react';

const BattleInput = React.memo(({ input, loading, handleInputChange, handleKeyDown, submitQuery }) => {
  const textareaRef = useRef(null);

  const onChange = (e) => {
    handleInputChange(e);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = '44px';
      ta.style.height = Math.min(ta.scrollHeight, 140) + 'px';
    }
  };

  const onSubmit = () => {
    submitQuery();
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
    }
  };

  return (
    <div className="input-area">
      <div className="input-container">
        <div className="input-box">
          <textarea
            ref={textareaRef}
            id="chat-input"
            className="chat-textarea"
            placeholder="Ask a coding question to battle two AI models…"
            value={input}
            onChange={onChange}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={loading}
          />
          <div className="input-actions">
            <span className="input-hint">Shift+Enter for newline</span>
            <button
              id="send-btn"
              className={`send-btn ${input.trim() && !loading ? 'active' : ''}`}
              onClick={onSubmit}
              disabled={!input.trim() || loading}
            >
              {loading ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spin">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

BattleInput.displayName = 'BattleInput';

export default BattleInput;
