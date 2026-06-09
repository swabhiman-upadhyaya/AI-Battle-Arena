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
    <div className="p-[0.75rem_1rem_1rem] md:p-[1rem_1.75rem_1.25rem] bg-[var(--color-bg-primary)] border-t border-[var(--color-border-light)] shrink-0">
      <div className="max-w-[960px] mx-auto">
        <div className="flex flex-col bg-[var(--color-bg-secondary)] border-[1.5px] border-[var(--color-border-light)] rounded-2xl shadow-[var(--shadow-md)] transition-all duration-200 overflow-hidden focus-within:border-[var(--color-border-focus)] focus-within:shadow-[var(--shadow-focus),var(--shadow-md)]">
          <textarea
            ref={textareaRef}
            id="chat-input"
            className="flex-1 p-[0.85rem_1.1rem_0.4rem] bg-transparent border-none outline-none resize-none font-['Inter',sans-serif] text-[0.9rem] leading-[1.55] text-[var(--color-text-primary)] min-h-[44px] max-h-[140px] overflow-y-auto placeholder:text-[var(--color-text-placeholder)] disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder="Ask a coding question to battle two AI models…"
            value={input}
            onChange={onChange}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={loading}
          />
          <div className="flex items-center justify-between p-[0.4rem_0.75rem_0.6rem_1.1rem]">
            <span className="text-[0.71rem] text-[var(--color-text-placeholder)]">Shift+Enter for newline</span>
            <button
              id="send-btn"
              className={`w-[34px] h-[34px] rounded-lg border-none flex items-center justify-center transition-all duration-200 shrink-0 ${
                input.trim() && !loading
                  ? 'bg-gradient-to-br from-[#5b8dee] to-[#7c6bf0] text-white cursor-pointer shadow-[0_3px_8px_rgba(91,141,238,0.35)] hover:scale-105 hover:shadow-[0_4px_12px_rgba(91,141,238,0.45)] active:scale-95'
                  : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-placeholder)] cursor-not-allowed'
              }`}
              onClick={onSubmit}
              disabled={!input.trim() || loading}
            >
              {loading ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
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
