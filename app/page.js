'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { marked } from 'marked';

// Configure marked
marked.setOptions({
  breaks: true,
  gfm: true,
});

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function createThread(title = 'New chat') {
  return {
    id: generateId(),
    title,
    messages: [],
    createdAt: Date.now(),
  };
}

// Icons as components
function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconSend() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function IconAttach() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconFile() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function IconStop() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="2" />
    </svg>
  );
}

function IconSettings() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function IconSun() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function IconMonitor() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

export default function Home() {
  const [threads, setThreads] = useState([]);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [inputText, setInputText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [model, setModel] = useState('gpt-5.4');
  const [thinkingEnabled, setThinkingEnabled] = useState(true);
  const [reasoningEffort, setReasoningEffort] = useState('high');
  const [sidebarClosedDesktop, setSidebarClosedDesktop] = useState(false);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [pendingAttachments, setPendingAttachments] = useState([]);
  const [systemPrompt, setSystemPrompt] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState('system'); // 'system', 'light', 'dark'

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Load threads and system prompt from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('chat-threads');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setThreads(parsed);
        if (parsed.length > 0) {
          setActiveThreadId(parsed[0].id);
        }
      } catch {
        // ignore parse errors
      }
    }
    const savedPrompt = localStorage.getItem('chat-system-prompt');
    if (savedPrompt) setSystemPrompt(savedPrompt);

    const savedTheme = localStorage.getItem('chat-theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.setAttribute('data-theme', savedTheme);
    }
  }, []);

  // Update theme when it changes
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('chat-theme', theme);
  }, [theme]);

  // Save threads to localStorage
  useEffect(() => {
    if (threads.length > 0) {
      localStorage.setItem('chat-threads', JSON.stringify(threads));
    }
  }, [threads]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [threads, activeThreadId]);

  const activeThread = threads.find((t) => t.id === activeThreadId);

  const handleNewThread = useCallback(() => {
    const thread = createThread();
    setThreads((prev) => [thread, ...prev]);
    setActiveThreadId(thread.id);
    setSidebarOpenMobile(false);
    inputRef.current?.focus();
  }, []);

  const handleDeleteThread = useCallback((e, threadId) => {
    e.stopPropagation();
    setThreads((prev) => {
      const updated = prev.filter((t) => t.id !== threadId);
      if (threadId === activeThreadId) {
        setActiveThreadId(updated.length > 0 ? updated[0].id : null);
      }
      if (updated.length === 0) {
        localStorage.removeItem('chat-threads');
      }
      return updated;
    });
  }, [activeThreadId]);

  const handleSelectThread = useCallback((threadId) => {
    setActiveThreadId(threadId);
    setSidebarOpenMobile(false);
    inputRef.current?.focus();
  }, []);

  const toggleSidebar = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setSidebarOpenMobile((prev) => !prev);
    } else {
      setSidebarClosedDesktop((prev) => !prev);
    }
  }, []);

  const handleFileAttach = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const isImage = file.type.startsWith('image/');
        setPendingAttachments((prev) => [
          ...prev,
          {
            id: generateId(),
            name: file.name,
            type: isImage ? 'image' : 'file',
            data: ev.target.result,
            mimeType: file.type,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  }, []);

  const removeAttachment = useCallback((attachmentId) => {
    setPendingAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
  }, []);

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const handleSend = useCallback(async () => {
    const text = inputText.trim();
    if (!text && pendingAttachments.length === 0) return;
    if (isStreaming) return;

    let currentThreadId = activeThreadId;

    // Auto-create thread if none exists
    if (!currentThreadId) {
      const thread = createThread();
      setThreads((prev) => [thread, ...prev]);
      currentThreadId = thread.id;
      setActiveThreadId(thread.id);
    }

    const userMessage = {
      id: generateId(),
      role: 'user',
      content: text,
      attachments: pendingAttachments.length > 0 ? [...pendingAttachments] : undefined,
    };

    const assistantMessage = {
      id: generateId(),
      role: 'assistant',
      content: '',
      isStreaming: true,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === currentThreadId
          ? {
            ...t,
            messages: [...t.messages, userMessage, assistantMessage],
            // Auto-title from first message
            title:
              t.messages.length === 0
                ? text.substring(0, 50) + (text.length > 50 ? '…' : '')
                : t.title,
          }
          : t
      )
    );

    setInputText('');
    setPendingAttachments([]);

    setIsStreaming(true);
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      // Grab the current thread messages to send as context
      const currentThread = threads.find((t) => t.id === currentThreadId);
      const previousMessages = currentThread ? currentThread.messages : [];
      const allMessages = [
        ...previousMessages.filter((m) => !m.isStreaming).map((m) => ({
          role: m.role,
          content: m.content,
          attachments: m.attachments,
        })),
        {
          role: 'user',
          content: text,
          attachments: pendingAttachments.length > 0 ? pendingAttachments : undefined,
        },
      ];

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: allMessages,
          model,
          reasoning_effort: thinkingEnabled ? reasoningEffort : 'none',
          system_prompt: systemPrompt || undefined,
        }),
        signal: abortController.signal,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Request failed');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === 'delta') {
                setThreads((prev) =>
                  prev.map((t) =>
                    t.id === currentThreadId
                      ? {
                        ...t,
                        messages: t.messages.map((m) =>
                          m.id === assistantMessage.id
                            ? { ...m, content: m.content + data.text }
                            : m
                        ),
                      }
                      : t
                  )
                );
              } else if (data.type === 'error') {
                setThreads((prev) =>
                  prev.map((t) =>
                    t.id === currentThreadId
                      ? {
                        ...t,
                        messages: t.messages.map((m) =>
                          m.id === assistantMessage.id
                            ? { ...m, content: `Error: ${data.message}`, isStreaming: false }
                            : m
                        ),
                      }
                      : t
                  )
                );
              } else if (data.type === 'done') {
                setThreads((prev) =>
                  prev.map((t) =>
                    t.id === currentThreadId
                      ? {
                        ...t,
                        messages: t.messages.map((m) =>
                          m.id === assistantMessage.id
                            ? { ...m, isStreaming: false }
                            : m
                        ),
                      }
                      : t
                  )
                );
              }
            } catch {
              // ignore malformed JSON
            }
          }
        }
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setThreads((prev) =>
          prev.map((t) =>
            t.id === currentThreadId
              ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === assistantMessage.id
                    ? { ...m, content: `Error: ${error.message}`, isStreaming: false }
                    : m
                ),
              }
              : t
          )
        );
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  }, [inputText, pendingAttachments, isStreaming, activeThreadId, threads, model, thinkingEnabled, reasoningEffort, systemPrompt]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  // Auto-resize textarea
  const handleInputChange = useCallback((e) => {
    setInputText(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
  }, []);

  const handleSystemPromptChange = useCallback((e) => {
    setSystemPrompt(e.target.value);
    localStorage.setItem('chat-system-prompt', e.target.value);
  }, []);

  function renderMarkdown(text) {
    return { __html: marked.parse(text || '') };
  }

  return (
    <div className="app">
      {/* Sidebar overlay for mobile */}
      <div
        className={`sidebar-overlay ${sidebarOpenMobile ? 'visible' : ''}`}
        onClick={() => setSidebarOpenMobile(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarClosedDesktop ? 'closed-desktop' : ''} ${sidebarOpenMobile ? 'open-mobile' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-brand">Chat</span>
          <button className="btn-new-chat" onClick={handleNewThread}>
            <IconPlus />
            New
          </button>
        </div>
        <div className="thread-list">
          {threads.map((thread) => (
            <div
              key={thread.id}
              className={`thread-item ${thread.id === activeThreadId ? 'active' : ''}`}
              onClick={() => handleSelectThread(thread.id)}
            >
              <span className="thread-title">{thread.title}</span>
              <button
                className="thread-delete"
                onClick={(e) => handleDeleteThread(e, thread.id)}
              >
                <IconTrash />
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button
              className="btn-sidebar-toggle"
              onClick={toggleSidebar}
            >
              <IconMenu />
            </button>
            <select
              className="model-select"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="gpt-5.4">GPT-5.4</option>
              <option value="gpt-5-mini">GPT-5 Mini</option>
              <option value="gpt-5-nano">GPT-5 Nano</option>
            </select>
          </div>
          <div className="header-right">
            <label className="thinking-toggle">
              <span>Thinking</span>
              <input
                type="checkbox"
                checked={thinkingEnabled}
                onChange={(e) => setThinkingEnabled(e.target.checked)}
              />
              <span className="toggle-track">
                <span className="toggle-thumb" />
              </span>
            </label>
            <select
              className={`effort-select ${thinkingEnabled ? 'visible' : ''}`}
              value={reasoningEffort}
              onChange={(e) => setReasoningEffort(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              className={`btn-settings ${showSettings ? 'active' : ''}`}
              onClick={() => setShowSettings(!showSettings)}
              title="System prompt"
            >
              <IconSettings />
            </button>
          </div>
        </header>

        {/* System Prompt Panel */}
        {showSettings && (
          <div className="settings-panel">
            <div className="settings-panel-row">
              <div className="settings-panel-group">
                <div className="settings-panel-header">
                  <span className="settings-panel-label">Theme</span>
                </div>
                <div className="theme-toggle-group">
                  <button
                    className={`btn-theme ${theme === 'system' ? 'active' : ''}`}
                    onClick={() => setTheme('system')}
                    title="System Theme"
                  >
                    <IconMonitor /> System
                  </button>
                  <button
                    className={`btn-theme ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => setTheme('light')}
                    title="Light Theme"
                  >
                    <IconSun /> Light
                  </button>
                  <button
                    className={`btn-theme ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => setTheme('dark')}
                    title="Dark Theme"
                  >
                    <IconMoon /> Dark
                  </button>
                </div>
              </div>
            </div>

            <div className="settings-panel-header" style={{ marginTop: '16px' }}>
              <span className="settings-panel-label">System Prompt</span>
              <span className="settings-panel-hint">Instructs the AI how to behave</span>
            </div>
            <textarea
              className="system-prompt-input"
              placeholder="You are a helpful assistant..."
              value={systemPrompt}
              onChange={handleSystemPromptChange}
              rows={3}
            />
          </div>
        )}

        {/* Chat Area */}
        <div className="chat-area">
          {(!activeThread || activeThread.messages.length === 0) ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <IconChat />
              </div>
              <h2>Start a conversation</h2>
              <p>Send a message to begin chatting with AI</p>
            </div>
          ) : (
            <div className="messages">
              {activeThread.messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.role}`}>
                  <div className="message-role">
                    {msg.role === 'user' ? 'You' : 'AI'}
                  </div>
                  {msg.content && (
                    <div
                      className={`message-content ${msg.isStreaming ? 'streaming-cursor' : ''}`}
                      dangerouslySetInnerHTML={renderMarkdown(msg.content)}
                    />
                  )}
                  {msg.isStreaming && !msg.content && (
                    <div className="loading-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="message-attachments">
                      {msg.attachments.map((att) =>
                        att.type === 'image' ? (
                          <img
                            key={att.id}
                            src={att.data}
                            alt={att.name}
                            className="attachment-preview"
                          />
                        ) : (
                          <div key={att.id} className="attachment-file">
                            <IconFile />
                            <span>{att.name}</span>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          )}

          {/* Input Area */}
          <div className="input-area">
            {pendingAttachments.length > 0 && (
              <div className="input-attachments-bar">
                {pendingAttachments.map((att) => (
                  <span key={att.id} className="input-attachment-tag">
                    {att.type === 'image' ? '🖼' : '📄'} {att.name}
                    <button onClick={() => removeAttachment(att.id)}>
                      <IconX />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="input-wrapper">
              <button className="btn-attach" onClick={handleFileAttach}>
                <IconAttach />
              </button>
              <textarea
                ref={inputRef}
                className="chat-input"
                placeholder="Send a message..."
                value={inputText}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                rows={1}
              />
              {isStreaming ? (
                <button className="btn-send" onClick={stopStreaming}>
                  <IconStop />
                </button>
              ) : (
                <button
                  className="btn-send"
                  onClick={handleSend}
                  disabled={!inputText.trim() && pendingAttachments.length === 0}
                >
                  <IconSend />
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.md,.csv,.json,.js,.py,.html,.css"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
