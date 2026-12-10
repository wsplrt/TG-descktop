import { useEffect, useMemo, useRef, useState } from 'react';
import { chats as initialChats, getAvatarGradient, getInitials } from './data.js';
import './App.css';

const Icon = ({ name, size = 20, className = '' }) => {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    style: { display: 'block' },
  };
  switch (name) {
    case 'search':
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.2 16.2 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'compose':
      return (
        <svg {...p}>
          <path d="M14 4.5 19.5 10 9 20.5H3.5V15L14 4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M11.5 7 17 12.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'info':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 10.8V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="7.8" r="0.9" fill="currentColor" />
        </svg>
      );
    case 'video':
      return (
        <svg {...p}>
          <rect x="3" y="7" width="12.5" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="m15.5 10 5-2.8v9.6l-5-2.8V10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...p}>
          <path d="M7 4.5h2l1.2 4-1.8 1.2a10.5 10.5 0 0 0 5 5l1.1-1.8 4 1.2v2a2 2 0 0 1-2.2 2A13.8 13.8 0 0 1 4.9 6.7 2 2 0 0 1 7 4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...p}>
          <rect x="9" y="4.5" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.2 11.2a4.8 4.8 0 0 0 9.6 0M12 16v3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'send':
      return (
        <svg {...p} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="currentColor" />
          <path d="M12 7v10M8.5 10.5 12 7l3.5 3.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'emoji':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 14.2c.9 1.4 2.1 2.1 3.5 2.1s2.6-.7 3.5-2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9.2" cy="10.1" r="1" fill="currentColor" />
          <circle cx="14.8" cy="10.1" r="1" fill="currentColor" />
        </svg>
      );
    case 'chevron':
      return (
        <svg {...p}>
          <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'back':
      return (
        <svg {...p}>
          <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
};

function Avatar({ chat, size = 40, className = '' }) {
  if (chat.isSaved) {
    return (
      <div className={`avatar avatar-saved ${className}`} style={{ width: size, height: size }}>
        <svg width={size * 0.48} height={size * 0.48} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 4.5h10v15l-5-3.6-5 3.6v-15Z" fill="white" />
        </svg>
      </div>
    );
  }
  if (chat.id === 'telegram') {
    return (
      <div
        className={`avatar ${className}`}
        style={{ width: size, height: size, background: 'linear-gradient(180deg, #5BC4F8 0%, #2A9FE8 100%)' }}
      >
        <svg width={size * 0.54} height={size * 0.54} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.5 13.8 9.3 18c.4 0 .6-.2.8-.4l2-1.9 4.1 3c.8.4 1.3.2 1.5-.7l2.7-12.7c.2-1-.4-1.5-1.1-1.2L3.7 10.2c-1 .4-1 1 0 1.3l4 1.2 9.3-5.9c.4-.3.8-.1.5.2L9.5 13.8Z" fill="white"/>
        </svg>
      </div>
    );
  }
  const [c1, c2] = getAvatarGradient(chat.avatarId ?? 0);
  return (
    <div
      className={`avatar ${className}`}
      style={{ width: size, height: size, background: `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)` }}
    >
      <span style={{ fontSize: Math.max(12, size * 0.36), fontWeight: 600 }}>{getInitials(chat.name)}</span>
    </div>
  );
}

function formatTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function formatClockLabel(raw) {
  // keep simple labels as-is (Yesterday, Mon, etc.), otherwise return raw
  if (!raw) return '';
  return raw;
}

function getPreview(chat) {
  const m = chat.lastMessage;
  if (!m) return '';
  return m.text || '';
}

function getPreviewPrefix(chat) {
  const m = chat.lastMessage;
  if (!m) return '';
  if (m.outgoing && !chat.isSaved) return 'You: ';
  if (m.from && !m.outgoing) return `${m.from}: `;
  return '';
}

export default function App() {
  const [chatState, setChatState] = useState(initialChats);
  const [selectedId, setSelectedId] = useState('alex');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const selectedChat = useMemo(
    () => chatState.find((c) => c.id === selectedId) || chatState[0],
    [chatState, selectedId]
  );

  const visibleChats = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...chatState];
    if (q) {
      list = list.filter((c) => {
        const inName = c.name.toLowerCase().includes(q);
        const inMsg = (c.lastMessage?.text || '').toLowerCase().includes(q);
        return inName || inMsg;
      });
    }
    return list.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return 0;
    });
  }, [chatState, query]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' });
  }, [selectedId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [selectedChat?.messages.length]);

  const handleSelectChat = (id) => {
    setSelectedId(id);
    setMobileListOpen(false);
    setChatState((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text || !selectedChat) return;
    const time = formatTime();
    const msg = { id: `m-${Date.now()}`, from: 'out', text, time, read: false };
    setChatState((prev) =>
      prev.map((c) => {
        if (c.id !== selectedChat.id) return c;
        return {
          ...c,
          messages: [...c.messages, msg],
          lastMessage: { from: 'You', text, time, outgoing: true, read: false },
        };
      })
    );
    setDraft('');
    inputRef.current?.focus();

    setTimeout(() => {
      setChatState((prev) =>
        prev.map((c) => {
          if (c.id !== selectedChat.id) return c;
          return {
            ...c,
            messages: c.messages.map((m) => (m.id === msg.id ? { ...m, read: true } : m)),
            lastMessage:
              c.lastMessage && c.lastMessage.text === text
                ? { ...c.lastMessage, read: true }
                : c.lastMessage,
          };
        })
      );
    }, 900);
  };

  const handleComposerKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const headerSubtitle = (chat) => {
    if (chat.isSaved) return 'chat with yourself';
    if (chat.isChannel) return 'channel';
    if (chat.isGroup) return `${chat.id === 'design' ? '8' : '12'} members`;
    if (chat.isBot) return 'bot';
    if (chat.online) return 'online';
    return chat.lastSeen || '';
  };
  return (
    <div className="app">
      <aside className={`sidebar ${mobileListOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
          <div className="traffic-lights" aria-hidden="true">
            <span className="tl tl-red" />
            <span className="tl tl-yellow" />
            <span className="tl tl-green" />
          </div>
          <div className="sidebar-top-spacer" />
          <button className="icon-btn compose-btn" aria-label="New message" title="New message">
            <Icon name="compose" size={20} />
          </button>
        </div>

        <div className="sidebar-search">
          <div className="search-wrap">
            <span className="search-icon"><Icon name="search" size={16} /></span>
            <input
              className="search-input"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="chat-list">
          {visibleChats.length === 0 && (
            <div className="empty-list">
              <div className="empty-list-title">No Results</div>
              <div className="empty-list-sub">No conversations matched “{query}”.</div>
            </div>
          )}
          {visibleChats.map((chat) => {
            const active = chat.id === selectedId;
            const preview = getPreview(chat);
            const prefix = getPreviewPrefix(chat);
            return (
              <button
                key={chat.id}
                className={`chat-row ${active ? 'active' : ''} ${chat.unread > 0 ? 'unread' : ''}`}
                onClick={() => handleSelectChat(chat.id)}
              >
                <div className="chat-row-avatar">
                  <Avatar chat={chat} size={44} />
                  {chat.online && <span className="online-dot" />}
                </div>
                <div className="chat-row-body">
                  <div className="chat-row-top">
                    <span className="chat-row-name">{chat.name}</span>
                    <span className="chat-row-time">{formatClockLabel(chat.lastMessage?.time || '')}</span>
                  </div>
                  <div className="chat-row-bottom">
                    <span className="chat-row-preview">
                      {prefix && <span className="chat-row-prefix">{prefix}</span>}
                      {preview}
                    </span>
                    {chat.unread > 0 && !active && (
                      <span className={`unread-pill ${chat.muted ? 'muted' : ''}`}>
                        {chat.unread > 99 ? '99+' : chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <main className="main">
        {selectedChat ? (
          <>
            <header className="chat-header">
              <div className="chat-header-left">
                <button className="mobile-back" aria-label="Back" onClick={() => setMobileListOpen(true)}>
                  <Icon name="back" size={22} />
                </button>
              </div>

              <div className="chat-header-center">
                <Avatar chat={selectedChat} size={38} className="header-avatar" />
                <div className="header-title">
                  <div className="header-name">{selectedChat.name}</div>
                  <div className={`header-sub ${selectedChat.online ? 'online' : ''}`}>
                    {headerSubtitle(selectedChat)}
                  </div>
                </div>
              </div>

              <div className="chat-header-right">
                <button className="icon-btn" aria-label="Audio call" title="Call">
                  <Icon name="phone" size={20} />
                </button>
                <button className="icon-btn" aria-label="Video call" title="Video">
                  <Icon name="video" size={20} />
                </button>
                <button className="icon-btn" aria-label="Info" title="Info">
                  <Icon name="info" size={20} />
                </button>
              </div>
            </header>

            <div className="messages">
              <div className="messages-inner">
                <div className="thread-meta">
                  <div className="thread-meta-time">Today 11:00 AM</div>
                </div>

                {selectedChat.messages.map((msg, idx) => {
                  const isOut = msg.from === 'out';
                  const prev = selectedChat.messages[idx - 1];
                  const next = selectedChat.messages[idx + 1];
                  const isFirstInGroup = !prev || prev.from !== msg.from;
                  const isLastInGroup = !next || next.from !== msg.from;
                  const showSender = !isOut && selectedChat.isGroup && msg.sender && isFirstInGroup;
                  return (
                    <div
                      key={msg.id}
                      className={[
                        'msg-row',
                        isOut ? 'out' : 'in',
                        isFirstInGroup ? 'first' : '',
                        isLastInGroup ? 'last' : '',
                      ].join(' ')}
                    >
                      {!isOut && (
                        <div className="msg-avatar-gutter">
                          {isLastInGroup ? (
                            <Avatar chat={selectedChat} size={28} className="msg-avatar" />
                          ) : <span className="msg-avatar-spacer" />}
                        </div>
                      )}
                      <div className="msg-stack">
                        {showSender && <div className="msg-sender" style={{ color: msg.senderColor || '#007aff' }}>{msg.sender}</div>}
                        <div className={`bubble ${isOut ? 'out' : 'in'} ${isLastInGroup ? 'tail' : ''}`}>
                          <span className="bubble-text">{msg.text}</span>
                        </div>
                        {isLastInGroup && (
                          <div className={`msg-time ${isOut ? 'out' : 'in'}`}>
                            {isOut ? (msg.read ? 'Read ' : 'Delivered ') : ''}{msg.time}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="composer">
              <button className="icon-btn composer-plus" aria-label="Add" title="Add">
                <Icon name="plus" size={22} />
              </button>
              <div className="composer-field">
                <input
                  ref={inputRef}
                  className="composer-input"
                  placeholder="iMessage"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleComposerKeyDown}
                />
                {!draft.trim() && (
                  <span className="composer-field-icon" aria-hidden="true">
                    <Icon name="emoji" size={18} />
                  </span>
                )}
              </div>
              {draft.trim() ? (
                <button className="icon-btn send-btn" aria-label="Send" title="Send" onClick={handleSend}>
                  <Icon name="send" size={28} />
                </button>
              ) : (
                <button className="icon-btn mic-btn" aria-label="Voice message" title="Voice message">
                  <Icon name="mic" size={22} />
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="no-chat">
            <div className="no-chat-icon">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 15.5a2.5 2.5 0 0 1-2.5 2.5H8l-4 3v-3.5A2.5 2.5 0 0 1 1.5 15V6.5A2.5 2.5 0 0 1 4 4h14.5A2.5 2.5 0 0 1 21 6.5v9Z" stroke="#c7c7cc" strokeWidth="1.4"/>
              </svg>
            </div>
            <div className="no-chat-title">No Conversation Selected</div>
            <div className="no-chat-sub">Choose a conversation from the list to start messaging.</div>
          </div>
        )}
      </main>
    </div>
  );
}
