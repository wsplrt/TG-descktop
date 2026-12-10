import { useEffect, useMemo, useRef, useState } from 'react';
import { chats as initialChats, folders, getAvatarGradient, getInitials } from './data.js';
import './App.css';

/* ---------- Icons (inline SVG, Telegram-style) ---------- */
const Icon = ({ name, size = 24, className = '' }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };
  switch (name) {
    case 'menu':
      return (
        <svg {...common}>
          <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.25" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.2 16.2 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" fill="currentColor" />
        </svg>
      );
    case 'more':
      return (
        <svg {...common}>
          <circle cx="5" cy="12" r="1.6" fill="currentColor" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <circle cx="19" cy="12" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'attach':
      return (
        <svg {...common}>
          <path d="M16.5 6.5 8.9 14.1a2.5 2.5 0 1 0 3.54 3.54l7.07-7.07a4 4 0 0 0-5.66-5.66L6.78 12a5.5 5.5 0 0 0 7.78 7.78l6.72-6.72" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'emoji':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="9.2" cy="10.2" r="1.1" fill="currentColor" />
          <circle cx="14.8" cy="10.2" r="1.1" fill="currentColor" />
          <path d="M8.5 14.2c.9 1.5 2.1 2.3 3.5 2.3s2.6-.8 3.5-2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...common}>
          <rect x="9" y="4" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 11a5 5 0 0 0 10 0M12 16v4M9 20h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'send':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M3.5 20.5 21 12 3.5 3.5l.01 6.5L15 12 3.51 14z" fill="currentColor" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common} viewBox="0 0 18 18" width={size} height={size}>
          <path d="M3.5 9.2 7.1 12.8 14.6 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'check2':
      return (
        <svg {...common} viewBox="0 0 20 18" width={size} height={size}>
          <path d="M2.2 9.2 5.8 12.8 13.2 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.8 9.2 10.4 12.8 17.8 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M9 4h6l-1 5 3 3v1h-4.5V20L12 22l-.5-2v-7H7v-1l3-3-1-5Z" fill="currentColor" />
        </svg>
      );
    case 'muted':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M4 9v6h3l4 4V5L7 9H4Z" fill="currentColor" />
          <path d="m16 9 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'bookmark':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M7 4h10v16l-5-3.5L7 20V4Z" fill="white" />
        </svg>
      );
    case 'channel':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3.5 9.2 7.8-3-2.9 7.8-1.6-3.2-3.3-1.6Z" fill="currentColor" />
        </svg>
      );
    case 'group':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 18.2c0-2.2 2.4-3.7 6-3.7s6 1.5 6 3.7V20H3v-1.8Zm12.5.1c0-1.5-.7-2.7-2-3.6.7-.2 1.5-.2 2.3-.2 2.8 0 4.7 1.2 4.7 3V20h-5v-1.7Z" fill="currentColor" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-3.1 3.1-5.5 7-5.5s7 2.4 7 5.5V21H5v-1Z" fill="currentColor" />
        </svg>
      );
    case 'allchats':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M21 15.5a2.5 2.5 0 0 1-2.5 2.5H8l-4 3v-3.5A2.5 2.5 0 0 1 1.5 15V6.5A2.5 2.5 0 0 1 4 4h14.5A2.5 2.5 0 0 1 21 6.5v9Z" fill="currentColor" />
        </svg>
      );
    case 'back':
      return (
        <svg {...common}>
          <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sidebar':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 4.5v15" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M7 10V7.5a5 5 0 0 1 10 0V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="5.5" y="10" width="13" height="10" rx="2.2" fill="currentColor" />
        </svg>
      );
    default:
      return <span />;
  }
};

function FolderIcon({ icon }) {
  switch (icon) {
    case 'all': return <Icon name="allchats" size={28} />;
    case 'personal': return <Icon name="user" size={28} />;
    case 'groups': return <Icon name="group" size={28} />;
    case 'channels': return <Icon name="channel" size={28} />;
    default: return <Icon name="allchats" size={28} />;
  }
}

function Avatar({ chat, size = 54, className = '' }) {
  if (chat.isSaved) {
    return (
      <div className={`avatar avatar-saved ${className}`} style={{ width: size, height: size }}>
        <Icon name="bookmark" size={size * 0.5} />
      </div>
    );
  }
  if (chat.id === 'telegram') {
    return (
      <div
        className={`avatar ${className}`}
        style={{
          width: size,
          height: size,
          background: 'linear-gradient(180deg, #29A9EA 0%, #1B93D2 100%)',
        }}
      >
        <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.5 13.8 9.3 18c.4 0 .6-.2.8-.4l2-1.9 4.1 3c.8.4 1.3.2 1.5-.7l2.7-12.7c.2-1-.4-1.5-1.1-1.2L3.7 10.2c-1 .4-1 1 0 1.3l4 1.2 9.3-5.9c.4-.3.8-.1.5.2L9.5 13.8Z" fill="white"/>
        </svg>
      </div>
    );
  }
  const [c1, c2] = getAvatarGradient(chat.avatarId ?? 0);
  const initials = getInitials(chat.name);
  return (
    <div
      className={`avatar ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
      }}
    >
      <span style={{ fontSize: size * 0.36, letterSpacing: '0.02em' }}>{initials}</span>
    </div>
  );
}

function formatTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

function MessageStatus({ msg }) {
  if (msg.from !== 'out') return null;
  return (
    <span className={`msg-status ${msg.read ? 'read' : ''}`}>
      <Icon name={msg.read ? 'check2' : 'check'} size={18} />
    </span>
  );
}

export default function App() {
  const [chatState, setChatState] = useState(initialChats);
  const [selectedId, setSelectedId] = useState('alex');
  const [activeFolder, setActiveFolder] = useState('all');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const selectedChat = useMemo(
    () => chatState.find((c) => c.id === selectedId) || chatState[0],
    [chatState, selectedId]
  );

  const folderCounts = useMemo(() => {
    const counts = { all: 0, personal: 0, groups: 0, channels: 0 };
    for (const c of chatState) {
      if (c.unread > 0 && !c.muted) {
        counts.all += c.unread;
        if (counts[c.folder] !== undefined) counts[c.folder] += c.unread;
      }
    }
    // For the demo, make folder badges look like Telegram's folder unread counters (chat counts)
    counts.personal = chatState.filter(c => c.folder === 'personal' && c.unread > 0).length;
    counts.groups = chatState.filter(c => c.folder === 'groups' && c.unread > 0).length;
    counts.channels = chatState.filter(c => c.folder === 'channels' && c.unread > 0 && !c.muted).length;
    counts.all = chatState.filter(c => c.unread > 0 && !c.muted).length;
    return counts;
  }, [chatState]);

  const visibleChats = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = chatState.filter((c) => activeFolder === 'all' || c.folder === activeFolder);
    if (q) {
      list = list.filter((c) => {
        const inName = c.name.toLowerCase().includes(q);
        const inMsg = (c.lastMessage?.text || '').toLowerCase().includes(q);
        return inName || inMsg;
      });
    }
    return [...list].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return 0;
    });
  }, [chatState, activeFolder, query]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' });
  }, [selectedId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [selectedChat?.messages.length]);

  const handleSelectChat = (id) => {
    setSelectedId(id);
    setMobileListOpen(false);
    setChatState((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text || !selectedChat) return;
    const time = formatTime();
    const msg = { id: `m-${Date.now()}`, from: 'out', text, time, read: false };
    setChatState((prev) =>
      prev.map((c) => {
        if (c.id !== selectedChat.id) return c;
        const messages = [...c.messages, msg];
        return {
          ...c,
          messages,
          lastMessage: { from: 'You', text, time, outgoing: true, read: false },
          pinned: c.pinned,
        };
      })
    );
    setDraft('');
    inputRef.current?.focus();

    // Simulate delivered/read for own message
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

  const getStatusText = (chat) => {
    if (chat.isSaved) return 'chat with yourself';
    if (chat.isChannel) return `${formatSubscribers(chat)} subscribers`;
    if (chat.isGroup) return `${formatMembers(chat)} members`;
    if (chat.isBot) return 'bot';
    if (chat.online) return 'online';
    return chat.lastSeen || 'last seen recently';
  };

  const formatSubscribers = (chat) => {
    if (chat.id === 'telegram') return '2 841 220';
    if (chat.id === 'news') return '54 103';
    return '1 024';
  };
  const formatMembers = (chat) => {
    if (chat.id === 'design') return '8';
    return '12';
  };

  const isOnline = (chat) => chat.online;

  return (
    <div className="app">
      <div className={`folder-rail ${showSidebar ? '' : 'collapsed'}`}>
        <button
          className="rail-hamburger"
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
          title="Menu"
        >
          <Icon name="menu" size={24} />
        </button>

        <div className="folder-list">
          {folders.map((f) => {
            const count = folderCounts[f.id] || 0;
            const active = activeFolder === f.id;
            return (
              <button
                key={f.id}
                className={`folder-item ${active ? 'active' : ''}`}
                onClick={() => setActiveFolder(f.id)}
                title={f.label}
              >
                <div className="folder-icon-wrap">
                  <FolderIcon icon={f.icon} />
                  {count > 0 && (
                    <span className="folder-badge">{count}</span>
                  )}
                </div>
                <span className="folder-label">{f.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rail-spacer" />
        <div className="rail-bottom">
          <button
            className="rail-collapse"
            onClick={() => setShowSidebar((v) => !v)}
            title={showSidebar ? 'Collapse' : 'Expand'}
          >
            <Icon name="sidebar" size={22} />
          </button>
        </div>

      </div>
      <div className={`chatlist-panel ${mobileListOpen ? 'mobile-open' : ''}`}>
        <div className="chatlist-header">
          {!showSidebar && (
            <button
              className="chatlist-hamburger"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              title="Menu"
            >
              <Icon name="menu" size={24} />
            </button>
          )}
          <div className="search-bar">
            <span className="search-icon">
              <Icon name="search" size={22} />
            </span>
            <input
              className="search-input"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="chatlist">
          {visibleChats.length === 0 && (
            <div className="chatlist-empty">
              <div className="chatlist-empty-title">No chats found</div>
              <div className="chatlist-empty-sub">Try a different search query.</div>
            </div>
          )}
          {visibleChats.map((chat) => {
            const active = chat.id === selectedId;
            const preview = chat.lastMessage;
            const prefix =
              preview?.outgoing && !chat.isSaved ? 'You: ' : preview?.from && !preview?.outgoing ? `${preview.from}: ` : '';
            return (
              <button
                key={chat.id}
                className={`chat-item ${active ? 'active' : ''} ${chat.pinned ? 'pinned' : ''}`}
                onClick={() => handleSelectChat(chat.id)}
              >
                <div className="chat-avatar-wrap">
                  <Avatar chat={chat} size={54} />
                  {isOnline(chat) && <span className="online-dot" />}
                </div>
                <div className="chat-item-body">
                  <div className="chat-item-top">
                    <div className="chat-item-name">
                      <span className="chat-name-text">{chat.name}</span>
                      {chat.verified && (
                        <span className="verified-badge" aria-label="Verified">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M9.2 3.3 10.7 2c.7-.6 1.9-.6 2.6 0l1.5 1.3 2 .1c1 0 1.8.8 1.8 1.8l.1 2 1.3 1.5c.6.7.6 1.9 0 2.6l-1.3 1.5-.1 2c0 1-.8 1.8-1.8 1.8l-2 .1-1.5 1.3c-.7.6-1.9.6-2.6 0l-1.5-1.3-2-.1c-1 0-1.8-.8-1.8-1.8l-.1-2L2 11.2c-.6-.7-.6-1.9 0-2.6L3.3 7l.1-2c0-1 .8-1.8 1.8-1.8l2-.1Z" fill="#3390ec"/>
                            <path d="m8.2 12 2.3 2.4 5.3-5.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      )}
                      {chat.muted && (
                        <span className="muted-icon">
                          <Icon name="muted" size={16} />
                        </span>
                      )}
                    </div>
                    <div className="chat-item-meta">
                      {preview?.outgoing && (
                        <span className={`meta-check ${preview.read ? 'read' : ''}`}>
                          <Icon name={preview.read ? 'check2' : 'check'} size={18} />
                        </span>
                      )}
                      <span className="chat-time">{preview?.time || ''}</span>
                    </div>
                  </div>
                  <div className="chat-item-bottom">
                    <div className="chat-preview">
                      {prefix && <span className="chat-preview-prefix">{prefix}</span>}
                      <span className="chat-preview-text">{preview?.text || ''}</span>
                    </div>
                    <div className="chat-badges">
                      {chat.pinned && chat.unread === 0 && (
                        <span className="pin-badge">
                          <Icon name="pin" size={16} />
                        </span>
                      )}
                      {chat.unread > 0 && (
                        <span className={`unread-badge ${chat.muted ? 'muted' : ''}`}>
                          {chat.unread > 99 ? '99+' : chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <div className="chat-panel">
        {selectedChat ? (
          <>
            <div className="chat-header">
              <div className="chat-header-left">
                <button className="mobile-back" aria-label="Back to chats" onClick={() => setMobileListOpen(true)}>
                  <Icon name="back" size={24} />
                </button>
                <div className="chat-header-info">
                  <div className="chat-header-title-row">
                    <span className="chat-header-name">{selectedChat.name}</span>
                    {selectedChat.verified && (
                      <span className="verified-badge" aria-label="Verified">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path d="M9.2 3.3 10.7 2c.7-.6 1.9-.6 2.6 0l1.5 1.3 2 .1c1 0 1.8.8 1.8 1.8l.1 2 1.3 1.5c.6.7.6 1.9 0 2.6l-1.3 1.5-.1 2c0 1-.8 1.8-1.8 1.8l-2 .1-1.5 1.3c-.7.6-1.9.6-2.6 0l-1.5-1.3-2-.1c-1 0-1.8-.8-1.8-1.8l-.1-2L2 11.2c-.6-.7-.6-1.9 0-2.6L3.3 7l.1-2c0-1 .8-1.8 1.8-1.8l2-.1Z" fill="#3390ec"/>
                          <path d="m8.2 12 2.3 2.4 5.3-5.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className={`chat-header-status ${isOnline(selectedChat) ? 'online' : ''}`}>
                    {getStatusText(selectedChat)}
                  </div>
                </div>
              </div>
              <div className="chat-header-actions">
                <button className="header-action" aria-label="Search in chat" title="Search">
                  <Icon name="search" size={24} />
                </button>
                {!selectedChat.isChannel && !selectedChat.isSaved && (
                  <button className="header-action" aria-label="Call" title="Call">
                    <Icon name="phone" size={22} />
                  </button>
                )}
                <button className="header-action" aria-label="More" title="More">
                  <Icon name="more" size={24} />
                </button>
              </div>
            </div>

            <div className="messages-area">
              <div className="messages-bg" aria-hidden="true" />
              <div className="messages-scroll">
                <div className="messages-inner">
                  <div className="date-separator">
                    <span>Today</span>
                  </div>

                  {selectedChat.messages.map((msg, idx) => {
                    const isOut = msg.from === 'out';
                    const prev = selectedChat.messages[idx - 1];
                    const next = selectedChat.messages[idx + 1];
                    const showSender = !isOut && selectedChat.isGroup && msg.sender && (!prev || prev.sender !== msg.sender || prev.from === 'out');
                    const isLastInGroup = !next || next.from !== msg.from || (next.sender !== msg.sender);
                    return (
                      <div
                        key={msg.id}
                        className={`message-row ${isOut ? 'out' : 'in'} ${isLastInGroup ? 'tail' : ''}`}
                      >
                        <div className={`bubble ${isOut ? 'out' : 'in'}`}>
                          {showSender && (
                            <div className="bubble-sender" style={{ color: msg.senderColor || '#3390ec' }}>
                              {msg.sender}
                            </div>
                          )}
                          <span className="bubble-text">{msg.text}</span>
                          <span className="bubble-meta">
                            <span className="bubble-time">{msg.time}</span>
                            <MessageStatus msg={msg} />
                          </span>
                          <span className="bubble-tail" aria-hidden="true" />
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </div>
            </div>

            <div className="composer">
              <div className="composer-inner">
                <button className="composer-icon-btn" aria-label="Attach" title="Attach">
                  <Icon name="attach" size={24} />
                </button>
                <div className="composer-input-wrap">
                  <input
                    ref={inputRef}
                    className="composer-input"
                    placeholder="Write a message..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={handleComposerKeyDown}
                  />
                </div>
                <button className="composer-icon-btn" aria-label="Emoji" title="Emoji">
                  <Icon name="emoji" size={24} />
                </button>
                {draft.trim() ? (
                  <button className="composer-send-btn" aria-label="Send" title="Send" onClick={handleSend}>
                    <Icon name="send" size={24} />
                  </button>
                ) : (
                  <button className="composer-icon-btn" aria-label="Voice message" title="Voice message">
                    <Icon name="mic" size={24} />
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="empty-chat">
            <div className="empty-chat-pill">Select a chat to start messaging</div>
          </div>
        )}
      </div>

      {menuOpen && (
        <div className={`main-menu ${showSidebar ? 'with-rail' : ''}`}>
          <div className="main-menu-header">
            <div className="menu-user-avatar">
              <div className="avatar" style={{ width: 48, height: 48, background: 'linear-gradient(135deg, #72d5fd, #2a9ef1)' }}>
                <span style={{ fontSize: 18 }}>Y</span>
              </div>
            </div>
            <div className="menu-user-info">
              <div className="menu-user-name">You</div>
              <div className="menu-user-phone">+7 900 000-00-00</div>
            </div>
          </div>
          <div className="main-menu-items">
            <button className="menu-item" onClick={() => setMenuOpen(false)}>
              <span className="menu-item-icon"><Icon name="group" size={22} /></span>
              <span>New Group</span>
            </button>
            <button className="menu-item" onClick={() => setMenuOpen(false)}>
              <span className="menu-item-icon"><Icon name="channel" size={22} /></span>
              <span>New Channel</span>
            </button>
            <button className="menu-item" onClick={() => setMenuOpen(false)}>
              <span className="menu-item-icon"><Icon name="user" size={22} /></span>
              <span>Contacts</span>
            </button>
            <button className="menu-item" onClick={() => setMenuOpen(false)}>
              <span className="menu-item-icon"><Icon name="phone" size={22} /></span>
              <span>Calls</span>
            </button>
            <button className="menu-item" onClick={() => { setMenuOpen(false); handleSelectChat('saved'); }}>
              <span className="menu-item-icon"><Icon name="bookmark" size={22} /></span>
              <span>Saved Messages</span>
            </button>
            <div className="menu-divider" />
            <button className="menu-item" onClick={() => { setShowSidebar((v) => !v); setMenuOpen(false); }}>
              <span className="menu-item-icon"><Icon name="sidebar" size={22} /></span>
              <span>{showSidebar ? 'Hide sidebar' : 'Show sidebar'}</span>
            </button>
            <div className="menu-version">Telegram Desktop</div>
          </div>
        </div>
      )}

      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
    </div>
  );
}
