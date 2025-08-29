import React, { useState, useEffect, useRef } from 'react';

// Mock conversation data
const mockConversations = [
  {
    id: 1,
    contact: 'Seller: TechTrend',
    lastMessage: 'Your order has been shipped!',
    timestamp: '2025-06-18 10:30 AM',
    unread: 2,
  },
  {
    id: 2,
    contact: 'Support: E-Shop',
    lastMessage: 'How can we assist you today?',
    timestamp: '2025-06-17 3:15 PM',
    unread: 0,
  },
];

// Mock messages for selected conversation
const mockMessages = [
  {
    id: 1,
    sender: 'Seller: TechTrend',
    content: 'Hi! Your order #1234 is confirmed.',
    timestamp: '2025-06-18 9:00 AM',
  },
  {
    id: 2,
    sender: 'You',
    content: 'Thanks! When will it ship?',
    timestamp: '2025-06-18 9:05 AM',
  },
  {
    id: 3,
    sender: 'Seller: TechTrend',
    content: 'Your order has been shipped!',
    timestamp: '2025-06-18 10:30 AM',
  },
];

const Chat = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Scroll to bottom of messages on update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      sender: 'You',
      content: newMessage,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }),
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const handleSelectConversation = (conv) => {
    setSelectedConversation(conv);
    setMessages(mockMessages); // Using mock data for demo
  };

  const handleBackToConversations = () => {
    setSelectedConversation(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {selectedConversation ? (
        <div className="flex flex-col h-full">
          {/* Chat Header */}
          <div className="flex items-center p-4 bg-white border-b border-gray-200">
            <button 
              onClick={handleBackToConversations}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back
            </button>
            <h2 className="ml-4 text-lg font-semibold text-gray-800">{selectedConversation.contact}</h2>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                      msg.sender === 'You'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white border border-gray-200 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <span
                      className={`block text-xs mt-1 ${
                        msg.sender === 'You' ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full bg-white">
          <h2 className="p-4 text-xl font-bold text-gray-800 border-b border-gray-200">Conversations</h2>
          <div className="flex-1 overflow-y-auto">
            {mockConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => handleSelectConversation(conv)}
                className="p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-gray-900">{conv.contact}</h3>
                  <span className="text-xs text-gray-500">{conv.timestamp}</span>
                </div>
                <p className="mt-1 text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                {conv.unread > 0 && (
                  <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-blue-500 text-white rounded-full">
                    {conv.unread}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
