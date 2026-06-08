import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import remarkGfm from 'remark-gfm';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';

const customStyle = {
  ...vs,
  'pre[class*="language-"]': {
    ...vs['pre[class*="language-"]'],
    background: '#f8f9fc',
    border: '1px solid #e2e5ea',
    borderRadius: '8px',
    padding: '1rem 1.25rem',
    margin: '0.75rem 0',
    fontSize: '0.82rem',
    lineHeight: '1.65',
    overflowX: 'auto',
  },
  'code[class*="language-"]': {
    ...vs['code[class*="language-"]'],
    background: 'transparent',
    fontSize: '0.82rem',
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  },
};

const MarkdownRenderer = ({ content }) => {
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="
      text-[0.9rem] leading-[1.7] text-[var(--color-text-primary)]
      [&_h1]:text-[1.3rem] [&_h1]:font-bold [&_h1]:text-[var(--color-text-primary)] [&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:pb-1.5 [&_h1]:border-b-2 [&_h1]:border-[var(--color-border-light)]
      [&_h2]:text-[1.1rem] [&_h2]:font-[650] [&_h2]:text-[var(--color-text-primary)] [&_h2]:mt-3.5 [&_h2]:mb-1.5
      [&_h3]:text-[0.95rem] [&_h3]:font-[600] [&_h3]:text-[var(--color-text-secondary)] [&_h3]:mt-3 [&_h3]:mb-1.5
      [&_p]:my-2 [&_p]:text-[var(--color-text-secondary)]
      [&_ul]:pl-[1.4rem] [&_ul]:my-2 [&_ul]:list-disc
      [&_ol]:pl-[1.4rem] [&_ol]:my-2 [&_ol]:list-decimal
      [&_li]:my-1 [&_li]:text-[var(--color-text-secondary)]
      [&_strong]:font-[600] [&_strong]:text-[var(--color-text-primary)]
      [&_blockquote]:border-l-[3px] [&_blockquote]:border-[var(--color-accent-blue)] [&_blockquote]:bg-[var(--color-accent-blue-light)] [&_blockquote]:px-4 [&_blockquote]:py-2.5 [&_blockquote]:rounded-r-md [&_blockquote]:my-2.5 [&_blockquote]:text-[var(--color-text-secondary)] [&_blockquote]:italic
      [&_hr]:border-none [&_hr]:border-t [&_hr]:border-[var(--color-border-light)] [&_hr]:my-3
    ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const codeString = String(children).replace(/\n$/, '');
            
            if (!inline && match) {
              return (
                <div className="my-3 rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border-light)] shadow-[var(--shadow-sm)]">
                  <div className="flex items-center justify-between bg-[#eef0f4] px-3.5 py-1.5 border-b border-[var(--color-border-light)]">
                    <span className="font-['JetBrains_Mono',monospace] text-[0.72rem] font-medium text-[var(--color-text-muted)] uppercase tracking-[0.08em]">
                      {match[1]}
                    </span>
                    <button
                      onClick={() => handleCopy(codeString)}
                      className="flex items-center gap-1 px-2 py-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[var(--radius-sm)] text-[var(--color-text-muted)] text-[0.72rem] font-medium cursor-pointer transition-all duration-200 hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-medium)]"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                      Copy
                    </button>
                  </div>
                  <SyntaxHighlighter
                    {...props}
                    style={customStyle}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{
                      background: '#f8f9fc',
                      border: '1px solid #e2e5ea',
                      borderTopLeftRadius: '0',
                      borderTopRightRadius: '0',
                      borderBottomLeftRadius: '8px',
                      borderBottomRightRadius: '8px',
                      margin: '0',
                      padding: '1rem 1.25rem',
                      fontSize: '0.82rem',
                      lineHeight: '1.65',
                    }}
                  >
                    {codeString}
                  </SyntaxHighlighter>
                </div>
              );
            }
            return (
              <code className="bg-[var(--color-bg-tertiary)] border border-[var(--color-border-light)] rounded bg-opacity-50 px-1.5 py-[0.1rem] text-[0.82rem] font-['JetBrains_Mono',monospace] text-[var(--color-accent-blue-dark)]" {...props}>
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
