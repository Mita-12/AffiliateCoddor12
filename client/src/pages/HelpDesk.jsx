// import React, { useState } from "react";
// import { HelpCircle } from "lucide-react";
// import { Label } from "../components/ui/label";
// import { Input } from "../components/ui/input";

// export default function HelpDesk() {
//   const [open, setOpen] = useState(false);
//   const [formData, setFormData] = useState({
//     email: "",
//     problem: ""
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitSuccess, setSubmitSuccess] = useState(false);
//   const [error, setError] = useState(null);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setError(null);

//     try {
//       // Get JWT token from localStorage (adjust as needed)
//       const token = localStorage.getItem("token");

//       const response = await fetch('http://localhost:3000/api/helpdesk/tickets', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token ? { 'Authorization': `Bearer ${token}` } : {})
//         },
//         body: JSON.stringify(formData)
//       });

//       const responseData = await response.json();

//       if (!response.ok) {
//         throw new Error(responseData.error || 'Failed to submit ticket');
//       }

//       setSubmitSuccess(true);
//       setFormData({
//         email: "",
//         problem: ""
//       });

//       setTimeout(() => {
//         setSubmitSuccess(false);
//         setOpen(false);
//       }, 3000);
//     } catch (error) {
//       console.error('Error submitting ticket:', error);
//       setError(error.message);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="fixed bottom-6 right-6 z-50 bg-red-900 text-white rounded-full w-16 h-16 flex flex-col items-center justify-center hover:bg-[#065a7a] transition-colors shadow-lg"
//         onClick={() => setOpen(true)}
//         aria-label="Open Help Desk"
//       >
//         <HelpCircle size={26} className="mt-1 cursor-pointer" />
//       </button>

//       {open && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl shadow-2xl w-80 p-6 relative">
//             <button
//               className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-xl"
//               onClick={() => {
//                 setOpen(false);
//                 setSubmitSuccess(false);
//                 setError(null);
//               }}
//               aria-label="Close"
//             >
//               &times;
//             </button>

//             {submitSuccess ? (
//               <div className="text-center py-4">
//                 <div className="text-green-500 font-bold mb-2">Ticket Submitted Successfully!</div>
//                 <div className="text-gray-600">Our team will get back to you soon.</div>
//               </div>
//             ) : (
//               <>
//                 <h2 className="text-xl font-bold mb-2 text-[#087096] flex items-center gap-2">
//                   <HelpCircle size={20} className="inline" />
//                   Raise a Ticket
//                 </h2>

//                 {error && (
//                   <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
//                     <div className="flex">
//                       <div className="text-red-700">
//                         {error}
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 <form onSubmit={handleSubmit}>
//                   <Label className="mt-3 block">
//                     E-mail
//                     <Input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                     />
//                   </Label>
//                   <Label className="mt-3 block">
//                     Describe your problem:
//                     <textarea
//                       className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#087096]"
//                       rows={4}
//                       name="problem"
//                       value={formData.problem}
//                       onChange={handleChange}
//                       required
//                       minLength={10}
//                     />
//                   </Label>
//                   <button
//                     type="submit"
//                     className="mt-3 w-full bg-[#087096] text-white rounded-lg py-2 font-semibold hover:bg-[#065a7a] transition-colors disabled:opacity-50"
//                     disabled={isSubmitting}
//                   >
//                     {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
//                   </button>
//                 </form>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


// import React, { useState } from 'react';
// import axios from 'axios';

// function HelpDesk() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState('');

//   const sendMessage = async () => {
//     if (!input) return;

//     const userMsg = { sender: 'user', text: input };
//     setMessages(prev => [...prev, userMsg]);

//     try {
//       const res = await axios.post('http://localhost:3000/api/chatBot', { message: input });
//       const botMsg = { sender: 'bot', text: res.data.reply };
//       setMessages(prev => [...prev, botMsg]);
//     } catch (err) {
//       console.error('Error:', err);
//     }

//     setInput('');
//   };

//   return (
//     <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
//       <h2>Free Chatbot</h2>
//       <div style={{ border: '1px solid #ccc', height: '300px', overflowY: 'scroll', padding: '10px' }}>
//         {messages.map((msg, idx) => (
//           <div key={idx} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
//             <strong>{msg.sender}:</strong> {msg.text}
//           </div>
//         ))}
//       </div>
//       <input
//         value={input}
//         onChange={e => setInput(e.target.value)}
//         onKeyDown={e => e.key === 'Enter' && sendMessage()}
//         style={{ width: '80%', padding: '10px' }}
//       />
//       <button onClick={sendMessage} style={{ padding: '10px' }}>Send</button>
//     </div>
//   );
// }

// export default HelpDesk;

// final 
// import React, { useState } from 'react';
// import axios from 'axios';
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from '@/components/ui/popover';
// import { Button } from '@/components/ui/button';

// function HelpDesk() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState('');

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = { sender: 'user', text: input };
//     setMessages((prev) => [...prev, userMsg]);

//     try {
//       const res = await axios.post('http://localhost:3000/api/chatBot', { message: input });
//       const botMsg = { sender: 'bot', text: res.data.reply };
//       setMessages((prev) => [...prev, botMsg]);
//     } catch (err) {
//       console.error('Error:', err);
//       const errorMsg = { sender: 'bot', text: "Sorry, I'm having trouble responding. Please try again later." };
//       setMessages((prev) => [...prev, errorMsg]);
//     }

//     setInput('');
//   };

//   return (
//     <Popover>
//       <PopoverTrigger asChild>
//         <Button variant="ghost" className="p-0 rounded-full hover:bg-blue-100/50">
//           <img 
//             className="h-14 w-14 rounded-full object-cover border-2 border-blue-400 hover:border-blue-500 shadow-md" 
//             src="https://tse4.mm.bing.net/th/id/OIP.y-YhNJRLXNXSDUznJ4hhWgHaHa?pid=Api&P=0&h=180" 
//             alt="ChatBot Assistant"
//           />
//         </Button>
//       </PopoverTrigger>

//       <PopoverContent className="w-[380px] p-0 bg-white rounded-xl shadow-xl border border-gray-200/80">
//         <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-4">
//           <h2 className="text-lg font-bold">Help Desk Assistant</h2>
//           <p className="text-xs opacity-90">Ask me anything about our services</p>
//         </div>
        
//         <div className="h-[400px] overflow-y-auto p-4 space-y-3 bg-gray-50/50">
//           {messages.length === 0 ? (
//             <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm">
//               <img 
//                 className="h-24 w-24 mb-3 opacity-60" 
//                 src="https://tse4.mm.bing.net/th/id/OIP.y-YhNJRLXNXSDUznJ4hhWgHaHa?pid=Api&P=0&h=180" 
//                 alt="Chat icon"
//               />
//               <p>How can I help you today?</p>
//             </div>
//           ) : (
//             messages.map((msg, idx) => (
//               <div
//                 key={idx}
//                 className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
//               >
//                 <div
//                   className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${
//                     msg.sender === 'user'
//                       ? 'bg-blue-500 text-white'
//                       : 'bg-white text-gray-800 border border-gray-200'
//                   }`}
//                 >
//                   {msg.text}
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
        
//         <div className="p-4 border-t border-gray-200 bg-white">
//           <div className="flex gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
//               className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               placeholder="Type your message..."
//             />
//             <Button 
//               onClick={sendMessage}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5"
//             >
//               Send
//             </Button>
//           </div>
//         </div>
//       </PopoverContent>
//     </Popover>
//   );
// }

// export default HelpDesk;

import React, { useState } from 'react';
import axios from 'axios';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

function HelpDesk() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isWaving, setIsWaving] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post('http://localhost:3000/api/chatBot', { message: input });
      const botMsg = { sender: 'bot', text: res.data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Error:', err);
      const errorMsg = { sender: 'bot', text: "Sorry, I'm having trouble responding. Please try again later." };
      setMessages((prev) => [...prev, errorMsg]);
    }

    setInput('');
  };

  return (
    <div className="relative">
      <Popover>
        <PopoverTrigger asChild>
          <Button 
            variant="ghost" 
            className="p-0 rounded-full hover:bg-blue-100/50"
            onMouseEnter={() => setIsWaving(true)}
            onMouseLeave={() => setIsWaving(false)}
          >
            <div className="relative">
              <img 
                className="h-14 w-14 rounded-full object-cover border-2 border-blue-400 hover:border-blue-500 shadow-md hover:scale-120 hover:cursor-pointer transition-all" 
                // src="https://tse4.mm.bing.net/th/id/OIP.y-YhNJRLXNXSDUznJ4hhWgHaHa?pid=Api&P=0&h=180" 
                src='chatBot.png'
                alt="ChatBot Assistant"
              />
              <span 
                className={`absolute -top-3 -right-3 text-2xl ${isWaving ? 'animate-wave' : ''}`}
                style={{
                  animation: isWaving ? 'wave 1s linear infinite' : 'none',
                  transformOrigin: '70% 70%'
                }}
              >
                👋
              </span>
            </div>
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[380px] p-0 bg-white rounded-xl shadow-xl border border-gray-200/80">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-4">
            <h2 className="text-lg font-bold">Help Desk Assistant</h2>
            <p className="text-xs opacity-90">Ask me anything about our services</p>
          </div>
          
          <div className="h-[400px] overflow-y-auto p-4 space-y-3 bg-gray-50/50">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm">
                <div className="relative mb-3">
                  <img 
                    className="h-24 w-24 opacity-60" 
                    // src="https://tse4.mm.bing.net/th/id/OIP.y-YhNJRLXNXSDUznJ4hhWgHaHa?pid=Api&P=0&h=180" 
                   src='chatBot.png'
                    alt="Chat icon"
                  />
                  <span className="absolute -top-4 -right-4 text-3xl animate-wave" style={{ animation: 'wave 2s linear infinite' }}>
                    👋
                  </span>
                </div>
                <p>How can I help you today?</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${
                      msg.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white text-gray-800 border border-gray-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Type your message..."
              />
              <Button 
                onClick={sendMessage}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5"
              >
                Send
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* <style jsx global>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        .animate-wave {
          animation: wave 1.5s linear infinite;
          transform-origin: 70% 70%;
          display: inline-block;
        }
      `}</style> */}
    </div>
  );
}

export default HelpDesk;