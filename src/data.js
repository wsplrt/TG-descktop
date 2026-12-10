export const folders = [
  { id: 'all', label: 'All chats', icon: 'all', count: 0 },
  { id: 'personal', label: 'Personal', icon: 'personal', count: 2 },
  { id: 'groups', label: 'Groups', icon: 'groups', count: 1 },
  { id: 'channels', label: 'Channels', icon: 'channels', count: 0 },
];

const avatarColors = [
  ['#ff885e', '#ff516a'],
  ['#ffcd6a', '#ffa85c'],
  ['#82b1ff', '#665fff'],
  ['#a0de7e', '#54cb68'],
  ['#53edd6', '#28c9b7'],
  ['#72d5fd', '#2a9ef1'],
  ['#e0a2f3', '#d669ed'],
];

export function getAvatarGradient(id) {
  return avatarColors[id % avatarColors.length];
}

export function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const chats = [
  {
    id: 'saved',
    name: 'Saved Messages',
    avatar: null,
    isSaved: true,
    folder: 'personal',
    pinned: true,
    muted: false,
    unread: 0,
    online: false,
    lastSeen: '',
    lastMessage: { from: 'You', text: 'Design reference: telegram desktop layout', time: '14:22', outgoing: true, read: true },
    messages: [
      { id: 's1', from: 'out', text: 'Не забыть: проверить сборку перед демо', time: '13:05', read: true },
      { id: 's2', from: 'out', text: 'Ссылка на макет: https://telegram.org', time: '13:06', read: true },
      { id: 's3', from: 'out', text: 'Design reference: telegram desktop layout', time: '14:22', read: true },
    ],
  },
  {
    id: 'alex',
    name: 'Alexey Kuznetsov',
    avatarId: 5,
    folder: 'personal',
    pinned: true,
    muted: false,
    unread: 2,
    online: true,
    lastSeen: 'online',
    lastMessage: { from: '', text: 'Ок, тогда созвон в 15:00 👍', time: '14:45', outgoing: false, read: false },
    messages: [
      { id: 'a1', from: 'in', text: 'Привет! Посмотрел макет, выглядит очень похоже.', time: '14:10', read: true },
      { id: 'a2', from: 'out', text: 'Привет! Да, стараюсь повторить Telegram Desktop 1 в 1.', time: '14:12', read: true },
      { id: 'a3', from: 'in', text: 'Круто. А сборка уже работает?', time: '14:18', read: true },
      { id: 'a4', from: 'out', text: 'Сейчас доделаю детали и соберу.', time: '14:20', read: true },
      { id: 'a5', from: 'in', text: 'Ок, тогда созвон в 15:00 👍', time: '14:45', read: false },
    ],
  },
  {
    id: 'design',
    name: 'Design Team',
    avatarId: 2,
    folder: 'groups',
    pinned: false,
    muted: false,
    unread: 5,
    online: false,
    lastSeen: 'last seen recently',
    isGroup: true,
    lastMessage: { from: 'Masha', text: 'Я обновила иконки в шапке', time: '14:30', outgoing: false, read: false },
    messages: [
      { id: 'd1', from: 'in', sender: 'Masha', senderColor: '#e36f74', text: 'Всем привет! Закинула новые правки по UI.', time: '13:40', read: true },
      { id: 'd2', from: 'in', sender: 'Ilya', senderColor: '#5ca8f3', text: 'Видел, выглядит чище. Мне нравится.', time: '13:55', read: true },
      { id: 'd3', from: 'out', text: 'Супер, сейчас подтяну изменения в проект.', time: '14:05', read: true },
      { id: 'd4', from: 'in', sender: 'Masha', senderColor: '#e36f74', text: 'Я обновила иконки в шапке', time: '14:30', read: false },
    ],
  },
  {
    id: 'telegram',
    name: 'Telegram',
    avatarId: 5,
    folder: 'channels',
    pinned: false,
    muted: false,
    unread: 0,
    online: false,
    lastSeen: '',
    isChannel: true,
    verified: true,
    lastMessage: { from: '', text: 'Telegram Desktop updated with new features and improvements.', time: '12:00', outgoing: false, read: true },
    messages: [
      { id: 't1', from: 'in', text: 'Telegram Desktop updated with new features and improvements.', time: '12:00', read: true },
      { id: 't2', from: 'in', text: 'This update brings a smoother experience, better animations, and bug fixes.', time: '12:00', read: true },
    ],
  },
  {
    id: 'maria',
    name: 'Maria Ivanova',
    avatarId: 6,
    folder: 'personal',
    pinned: false,
    muted: true,
    unread: 0,
    online: false,
    lastSeen: 'last seen 2 hours ago',
    lastMessage: { from: 'You', text: 'Отправила файлы на почту', time: '11:18', outgoing: true, read: true },
    messages: [
      { id: 'm1', from: 'in', text: 'Привет, можешь скинуть файлы?', time: '11:05', read: true },
      { id: 'm2', from: 'out', text: 'Конечно, сейчас.', time: '11:10', read: true },
      { id: 'm3', from: 'out', text: 'Отправила файлы на почту', time: '11:18', read: true },
    ],
  },
  {
    id: 'news',
    name: 'Frontend News',
    avatarId: 3,
    folder: 'channels',
    pinned: false,
    muted: true,
    unread: 124,
    online: false,
    lastSeen: '',
    isChannel: true,
    lastMessage: { from: '', text: 'React 19 patterns: what actually changed in practice', time: '10:47', outgoing: false, read: false },
    messages: [
      { id: 'n1', from: 'in', text: 'React 19 patterns: what actually changed in practice', time: '10:47', read: false },
      { id: 'n2', from: 'in', text: 'A quick breakdown of the new compiler, actions, and form patterns.', time: '10:47', read: false },
    ],
  },
  {
    id: 'sergey',
    name: 'Sergey',
    avatarId: 0,
    folder: 'personal',
    pinned: false,
    muted: false,
    unread: 0,
    online: false,
    lastSeen: 'last seen yesterday at 23:14',
    lastMessage: { from: '', text: 'Хорошо, договорились', time: 'Yesterday', outgoing: false, read: true },
    messages: [
      { id: 'se1', from: 'out', text: 'Сергей, завтра сможешь глянуть PR?', time: 'Yesterday', read: true },
      { id: 'se2', from: 'in', text: 'Да, напомни утром.', time: 'Yesterday', read: true },
      { id: 'se3', from: 'out', text: 'Ок!', time: 'Yesterday', read: true },
      { id: 'se4', from: 'in', text: 'Хорошо, договорились', time: 'Yesterday', read: true },
    ],
  },
  {
    id: 'bot',
    name: 'BotFather',
    avatarId: 5,
    folder: 'personal',
    pinned: false,
    muted: false,
    unread: 0,
    online: false,
    lastSeen: 'bot',
    isBot: true,
    verified: true,
    lastMessage: { from: '', text: 'Choose a bot from the list below:', time: 'Mon', outgoing: false, read: true },
    messages: [
      { id: 'b1', from: 'in', text: 'I can help you create and manage Telegram bots. If you\'re new to the Bot API, please see the manual.', time: 'Mon', read: true },
      { id: 'b2', from: 'in', text: 'Choose a bot from the list below:', time: 'Mon', read: true },
    ],
  },
];
