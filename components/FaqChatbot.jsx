'use client';

import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';

const QUICK_QUESTIONS = [
  'How much is an extra WhatsApp number?',
  'Can I reply myself on WhatsApp?',
  'What is included in RM997?',
  'Do you support BM and Chinese?',
];

export default function FaqChatbot() {
  const [mountEl, setMountEl] = useState(null);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Still have a question? Ask me anything about pricing, setup, WhatsApp numbers, or how Approval Mode works.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    setMountEl(document.getElementById('z-faq-chat-root'));
  }, []);

  useEffect(() => {
    if (messages.length > 1) {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      endRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    }
  }, [messages, loading]);

  async function ask(raw) {
    const question = raw.trim();
    if (!question || loading) return;
    setInput('');
    const history = messages.slice(-4).map((m) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.text,
    }));
    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setLoading(true);
    try {
      const res = await fetch('/api/faq-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text:
            data?.answer ||
            data?.error ||
            'Sorry, I could not load an answer right now. Please try again in a moment.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'Connection hiccup — please try again, or click "Find your leak (2 minutes)" to message our team directly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    ask(input);
  }

  if (!mountEl) return null;

  return createPortal(
    <div className="z-faq-chat" role="region" aria-label="Ask Zentra MY AI assistant">
      <div className="z-faq-chat-head">
        <div className="z-faq-chat-title-wrap">
          <span className="z-faq-chat-dot" aria-hidden="true" />
          <div>
            <div className="z-faq-chat-title">Ask Zentra AI</div>
            <div className="z-faq-chat-sub">Instant answers from our pricing &amp; setup guide</div>
          </div>
        </div>
        <span className="z-faq-chat-badge">24/7</span>
      </div>

      <div className="z-faq-chat-chips" role="group" aria-label="Quick questions">
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            className="z-faq-chip"
            onClick={() => ask(q)}
            disabled={loading}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="z-faq-chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.role === 'user' ? 'z-faq-bubble z-faq-bubble-user' : 'z-faq-bubble z-faq-bubble-bot'}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="z-faq-bubble z-faq-bubble-bot z-faq-bubble-loading">Thinking&hellip;</div>
        )}
        <div ref={endRef} />
      </div>

      <form className="z-faq-chat-form" onSubmit={onSubmit}>
        <input
          type="text"
          className="z-faq-chat-input"
          placeholder="Ask a question not listed above..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={300}
          aria-label="Your question"
        />
        <button type="submit" className="z-faq-chat-send" disabled={loading || !input.trim()}>
          Ask
        </button>
      </form>
    </div>,
    mountEl
  );
}
