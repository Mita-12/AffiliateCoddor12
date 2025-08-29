import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useParams } from 'react-router-dom';

const socket = io('http://localhost:3000'); // Adjust port if needed

const ChatPage = ({ currentUser }) => {
  const { chatId } = useParams(); // ID of the other user
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (currentUser?.id) {
      socket.emit('join', currentUser.id);
    }
  }, [currentUser]);

  // Fetch chat history
  useEffect(() => {
    const fetchMessages = async () => {
      const res = await axios.get(`http://localhost:3000/api/messages/${currentUser.id}/${chatId}`);
      setMessages(res.data);
    };
    fetchMessages();
  }, [chatId, currentUser.id]);

  // Scroll to bottom on new message
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Receive real-time messages
  useEffect(() => {
    socket.on('new_message', (msg) => {
      if (msg.sender_id === parseInt(chatId)) {
        setMessages(prev => [...prev, msg]);
      }
    });

    return () => socket.off('new_message');
  }, [chatId]);

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMsg = {
      sender_id: currentUser.id,
      receiver_id: parseInt(chatId),
      message,
    };

    await axios.post('http://localhost:3000/api/messages', newMsg);
    setMessages(prev => [
      ...prev,
      { ...newMsg, id: Date.now(), created_at: new Date().toISOString() }
    ]);
    setMessage('');
  };

  return (
    <div className="flex flex-col h-screen bg-white border rounded-xl shadow-sm max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f9fafb]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender_id === currentUser.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`px-4 py-3 rounded-xl max-w-md ${
                msg.sender_id === currentUser.id
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
              }`}
            >
              <p>{msg.message}</p>
              <p className="text-xs mt-2 text-right opacity-70">
                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={scrollRef}></div>
      </div>

      <form onSubmit={sendMessage} className="p-4 border-t bg-white flex gap-3 items-center">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-xl"
        />
        <Button
          type="submit"
          className="bg-blue-600 text-white rounded-xl px-4 py-2 flex items-center gap-1"
          disabled={!message.trim()}
        >
          <Send size={18} />
          Send
        </Button>
      </form>
    </div>
  );
};

export default ChatPage;
