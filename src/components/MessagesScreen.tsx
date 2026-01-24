import { Search, MoreVertical, UserPlus, Video, Phone, Smile, Paperclip, Send, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

const conversations = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?img=40',
    role: 'Full Stack Developer',
    lastMessage: 'Thanks for the mentorship session!',
    time: '5m ago',
    unread: 2,
    online: true,
    type: 'mentorship',
  },
  {
    id: 2,
    name: 'Alex Rodriguez',
    avatar: 'https://i.pravatar.cc/150?img=41',
    role: 'Product Manager at Google',
    lastMessage: 'Would love to connect and discuss the opportunity',
    time: '1h ago',
    unread: 0,
    online: true,
    type: 'professional',
  },
  {
    id: 3,
    name: 'Emma Wilson',
    avatar: 'https://i.pravatar.cc/150?img=42',
    role: 'UX Designer',
    lastMessage: 'The design looks great! 🎨',
    time: '3h ago',
    unread: 1,
    online: false,
    type: 'professional',
  },
  {
    id: 4,
    name: 'Michael Brown',
    avatar: 'https://i.pravatar.cc/150?img=43',
    role: 'Tech Lead at Microsoft',
    lastMessage: 'Let me know if you need any help with the project',
    time: '1d ago',
    unread: 0,
    online: false,
    type: 'mentorship',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    avatar: 'https://i.pravatar.cc/150?img=44',
    role: 'Startup Founder',
    lastMessage: 'Excited to collaborate!',
    time: '2d ago',
    unread: 0,
    online: true,
    type: 'professional',
  },
  {
    id: 6,
    name: 'David Kim',
    avatar: 'https://i.pravatar.cc/150?img=45',
    role: 'Senior Engineer at Amazon',
    lastMessage: 'Great meeting you at the conference!',
    time: '3d ago',
    unread: 0,
    online: false,
    type: 'professional',
  },
];

const connectionRequests = [
  {
    id: 1,
    name: 'David Kim',
    avatar: 'https://i.pravatar.cc/150?img=50',
    role: 'Senior Engineer at Amazon',
    mutual: 8,
  },
  {
    id: 2,
    name: 'Rachel Green',
    avatar: 'https://i.pravatar.cc/150?img=51',
    role: 'Product Designer',
    mutual: 5,
  },
];

// Sample chat messages
const chatMessages = [
  {
    id: 1,
    sender: 'Sarah Chen',
    message: 'Hi! Thanks for connecting. I saw your intro reel and was really impressed!',
    time: '10:30 AM',
    isMine: false,
  },
  {
    id: 2,
    sender: 'Me',
    message: 'Thank you so much! I really appreciate that.',
    time: '10:32 AM',
    isMine: true,
  },
  {
    id: 3,
    sender: 'Sarah Chen',
    message: 'I wanted to ask if you\'d be interested in a mentorship session? I\'m currently working on similar tech stack.',
    time: '10:33 AM',
    isMine: false,
  },
  {
    id: 4,
    sender: 'Me',
    message: 'Absolutely! I\'d be happy to help. When works best for you?',
    time: '10:35 AM',
    isMine: true,
  },
  {
    id: 5,
    sender: 'Sarah Chen',
    message: 'How about this Friday at 3 PM?',
    time: '10:36 AM',
    isMine: false,
  },
  {
    id: 6,
    sender: 'Me',
    message: 'Perfect! Friday at 3 PM works great. I\'ll send you a calendar invite.',
    time: '10:38 AM',
    isMine: true,
  },
  {
    id: 7,
    sender: 'Sarah Chen',
    message: 'Thanks for the mentorship session!',
    time: '2:45 PM',
    isMine: false,
  },
];

export function MessagesScreen() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [messageInput, setMessageInput] = useState('');

  const selectedConversation = conversations.find(c => c.id === selectedChat);

  return (
    <div className="h-full flex flex-col md:flex-row bg-white">
      {/* Conversations List */}
      <div className={`${selectedChat ? 'hidden md:flex' : 'flex'} flex-1 md:w-96 md:flex-none border-r border-gray-200 flex-col bg-gray-50`}>
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Messages</h2>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <UserPlus className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-9 md:pl-10 pr-4 py-2 md:py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>



        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`flex items-center gap-3 px-3 md:px-4 py-3 md:py-4 hover:bg-gray-100 cursor-pointer border-b border-gray-100 transition-colors ${selectedChat === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
                />
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 md:w-4 md:h-4 bg-green-500 border-2 border-white rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sm text-gray-900 truncate">{chat.name}</p>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{chat.time}</span>
                </div>
                <p className="text-xs text-gray-500 mb-1 truncate">{chat.role}</p>
                <div className="flex items-center justify-between">
                  <p className={`text-xs md:text-sm truncate ${chat.unread > 0 ? 'font-medium text-gray-900' : 'text-gray-500'}`}>
                    {chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <div className="ml-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                      {chat.unread}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedChat(null)}
                  className="md:hidden mr-2 text-blue-600"
                >
                  ← Back
                </button>
                <div className="relative">
                  <img
                    src={selectedConversation?.avatar}
                    alt={selectedConversation?.name}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                  />
                  {selectedConversation?.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 md:w-3.5 md:h-3.5 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-sm md:text-base text-gray-900">{selectedConversation?.name}</p>
                  <p className="text-xs md:text-sm text-gray-500">
                    {selectedConversation?.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Video className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Phone className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
            {/* Date Separator */}
            <div className="flex items-center justify-center">
              <div className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                Today
              </div>
            </div>

            {/* Messages */}
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-2 max-w-[85%] md:max-w-[70%] ${msg.isMine ? 'flex-row-reverse' : 'flex-row'}`}>
                  {!msg.isMine && (
                    <img
                      src={selectedConversation?.avatar}
                      alt={msg.sender}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                  )}
                  <div>
                    <div
                      className={`rounded-2xl px-4 py-2.5 ${msg.isMine
                          ? 'bg-blue-600 text-white rounded-br-sm'
                          : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                        }`}
                    >
                      <p className="text-sm md:text-base leading-relaxed">{msg.message}</p>
                    </div>
                    <p className={`text-xs text-gray-400 mt-1 ${msg.isMine ? 'text-right' : 'text-left'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-3 md:p-4">
            <div className="flex items-end gap-2 md:gap-3">
              <button className="p-2 md:p-2.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                <Smile className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <button className="p-2 md:p-2.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                <Paperclip className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              <div className="flex-1 bg-gray-100 rounded-xl px-4 py-2.5 md:py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-transparent text-sm md:text-base focus:outline-none"
                />
              </div>

              <button className="p-2.5 md:p-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                <Send className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State - Desktop Only */
        <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-10 h-10 md:w-12 md:h-12 text-blue-600" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Select a conversation</h3>
            <p className="text-sm md:text-base text-gray-500 mb-6">Choose from your existing conversations or start a new one</p>
            <button className="px-5 md:px-6 py-2.5 md:py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
              Start New Message
            </button>
          </div>
        </div>
      )}
    </div>
  );
}