// import React, { useState, useEffect, useRef } from 'react';
// import { ArrowLeft, Send, MoreVertical, Paperclip, Mic, Smile } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { Button } from '../components/ui/button';
// import { Input } from '../components/ui/input';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';

// const ChatPage = () => {
//   const { chatId } = useParams();
//   const navigate = useNavigate();
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);

//   // Enhanced mock customer data with avatars
//   const customers = {
//     '1': {
//       name: 'Alex Johnson',
//       avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
//       lastSeen: 'Online',
//       product: 'Wireless Headphones',
//       productPrice: '$129.99',
//       orderStatus: 'Shipped'
//     },
//     '2': {
//       name: 'Sarah Williams',
//       avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
//       lastSeen: '2 hours ago',
//       product: 'Smart Watch',
//       productPrice: '$199.99',
//       orderStatus: 'Delivered'
//     },
//     '3': {
//       name: 'Michael Brown',
//       avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
//       lastSeen: 'Yesterday',
//       product: 'Bluetooth Speaker',
//       productPrice: '$89.99',
//       orderStatus: 'Processing'
//     }
//   };

//   // Enhanced mock messages with more realistic conversation and message types
//   const mockMessages = {
//     '1': [
//       { id: 1, sender: 'customer', text: 'Hi there! I have a question about the wireless headphones I ordered.', time: '10:30 AM', type: 'text' },
//       { id: 2, sender: 'seller', text: 'Hello Alex! I\'d be happy to help. What would you like to know?', time: '10:32 AM', type: 'text' },
//       { id: 3, sender: 'customer', text: 'When can I expect them to ship? I\'m excited to try them out!', time: '10:33 AM', type: 'text' },
//       { id: 4, sender: 'seller', text: 'They\'ll be shipped tomorrow morning via express delivery. You should receive them in 2-3 business days.', time: '10:35 AM', type: 'text' },
//       { id: 5, sender: 'seller', text: 'Here\'s the tracking information for your reference:', time: '10:36 AM', type: 'text' },
//       { id: 6, sender: 'seller', text: 'TRACKING-789456123', time: '10:36 AM', type: 'info' }
//     ],
//     '2': [
//       { id: 1, sender: 'customer', text: 'Hello, I\'m interested in the smart watch. Is it waterproof?', time: 'Yesterday', type: 'text' },
//       { id: 2, sender: 'seller', text: 'Hi Sarah! Yes, it has IP68 water resistance rating, so it\'s safe for swimming and showering.', time: 'Yesterday', type: 'text' },
//       { id: 3, sender: 'customer', text: 'That\'s great! Does it work with iOS devices?', time: 'Yesterday', type: 'text' },
//       { id: 4, sender: 'seller', text: 'Absolutely! It\'s fully compatible with both iOS and Android.', time: 'Yesterday', type: 'text' },
//       { id: 5, sender: 'customer', text: 'https://example.com/watch-specs', time: 'Yesterday', type: 'link' }
//     ],
//     '3': [
//       { id: 1, sender: 'customer', text: 'The speaker I received has some damage on the right side. What should I do?', time: '2 days ago', type: 'text' },
//       { id: 2, sender: 'seller', text: 'I\'m so sorry to hear that, Michael. We can process a replacement for you immediately.', time: '2 days ago', type: 'text' },
//       { id: 3, sender: 'customer', text: 'Thank you! Should I return the damaged one first?', time: '2 days ago', type: 'text' },
//       { id: 4, sender: 'seller', text: 'We\'ll send the replacement today with a return label. Just use that to send back the damaged unit at your convenience.', time: '2 days ago', type: 'text' },
//       { id: 5, sender: 'customer', text: 'Here are photos of the damage:', time: '2 days ago', type: 'text' },
//       { id: 6, sender: 'customer', text: 'damage-photo.jpg', time: '2 days ago', type: 'image' }
//     ]
//   };

//   // Auto-scroll to bottom when messages change
//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     if (chatId && mockMessages[chatId]) {
//       setMessages(mockMessages[chatId]);

//       // Simulate customer typing for new chats
//       if (mockMessages[chatId].length === 0) {
//         setIsTyping(true);
//         setTimeout(() => {
//           setMessages([{
//             id: 1,
//             sender: 'customer',
//             text: 'Hello, I have a question about my order',
//             time: 'Just now',
//             type: 'text'
//           }]);
//           setIsTyping(false);
//         }, 1500);
//       }
//     }
//   }, [chatId]);

//   const handleSendMessage = (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;

//     const newMessage = {
//       id: messages.length + 1,
//       sender: 'seller',
//       text: message,
//       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//       type: 'text'
//     };

//     setMessages([...messages, newMessage]);
//     setMessage('');

//     // Simulate customer reply
//     setTimeout(() => {
//       setIsTyping(true);
//     }, 1000);

//     setTimeout(() => {
//       setMessages(prev => [
//         ...prev,
//         {
//           id: prev.length + 1,
//           sender: 'customer',
//           text: getRandomResponse(),
//           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//           type: Math.random() > 0.9 ? 'image' : 'text'
//         }
//       ]);
//       setIsTyping(false);
//     }, 3000);
//   };

//   const getRandomResponse = () => {
//     const responses = [
//       'Thanks for your help! I appreciate the quick response.',
//       'That makes sense, thank you!',
//       'Got it, thanks for clarifying.',
//       'Perfect, that answers my question.',
//       'I see, that works for me.',
//       'Can you tell me more about the warranty?',
//       'When will the next restock be?',
//       'Do you have this in other colors?'
//     ];
//     return responses[Math.floor(Math.random() * responses.length)];
//   };

//   const renderMessageContent = (msg) => {
//     switch (msg.type) {
//       case 'image':
//         return (
//           <div className="mt-2 rounded-lg overflow-hidden border border-gray-200">
//             <img
//               src="https://via.placeholder.com/300x200"
//               alt="Attachment"
//               className="w-full h-auto max-w-xs"
//             />
//           </div>
//         );
//       case 'link':
//         return (
//           <a
//             href={msg.text}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 hover:underline break-all"
//           >
//             {msg.text}
//           </a>
//         );
//       case 'info':
//         return (
//           <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg inline-block">
//             <p className="font-medium">{msg.text}</p>
//             <p className="text-xs mt-1">Tracking Number</p>
//           </div>
//         );
//       default:
//         return msg.text;
//     }
//   };

//   // if (!chatId) {
//   //   return (
//   //     <div className="bg-white rounded-lg shadow-sm border border-gray-200 max-w-4xl mx-auto my-6 overflow-hidden">
//   //       <div className="p-6 border-b border-gray-200">
//   //         <div className="flex justify-between items-center">
//   //           <div>
//   //             <h2 className="text-2xl font-bold text-gray-800">Messages</h2>
//   //             <p className="text-gray-500 mt-1">Communicate with your customers</p>
//   //           </div>
//   //           <div className="flex space-x-2">
//   //             <Button variant="outline" size="sm">
//   //               Mark all as read
//   //             </Button>
//   //             <Button variant="outline" size="sm">
//   //               Filter
//   //             </Button>
//   //           </div>
//   //         </div>
//   //       </div>
//   //       <div className="divide-y divide-gray-200">
//   //         {Object.entries(customers).map(([id, customer]) => (
//   //           <div
//   //             key={id}
//   //             className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors"
//   //             onClick={() => navigate(`/messages/${id}`)}
//   //           >
//   //             <div className="relative mr-4">
//   //               <Avatar>
//   //                 <AvatarImage src={customer.avatar} />
//   //                 <AvatarFallback className="bg-blue-100 text-blue-600">
//   //                   {customer.name.split(' ').map(n => n[0]).join('')}
//   //                 </AvatarFallback>
//   //               </Avatar>
//   //               {customer.lastSeen === 'Online' && (
//   //                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
//   //               )}
//   //             </div>
//   //             <div className="flex-1 min-w-0">
//   //               <div className="flex justify-between items-center">
//   //                 <h3 className="font-medium text-gray-800 truncate">{customer.name}</h3>
//   //                 <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
//   //                   {mockMessages[id]?.[mockMessages[id].length - 1]?.time || ''}
//   //                 </span>
//   //               </div>
//   //               <p className="text-sm text-gray-600 truncate mt-1">
//   //                 {mockMessages[id]?.[mockMessages[id].length - 1]?.text || 'No messages yet'}
//   //               </p>
//   //               <div className="flex items-center mt-2 space-x-2">
//   //                 <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
//   //                   {customer.product}
//   //                 </span>
//   //                 <span className="text-xs text-gray-500">{customer.productPrice}</span>
//   //                 <span className={`text-xs px-2 py-0.5 rounded-full ${
//   //                   customer.orderStatus === 'Shipped' ? 'bg-green-100 text-green-600' :
//   //                   customer.orderStatus === 'Delivered' ? 'bg-purple-100 text-purple-600' :
//   //                   'bg-yellow-100 text-yellow-600'
//   //                 }`}>
//   //                   {customer.orderStatus}
//   //                 </span>
//   //               </div>
//   //             </div>
//   //             {mockMessages[id]?.some(m => m.sender === 'customer' && m.time === 'Just now') && (
//   //               <div className="ml-4 w-2 h-2 rounded-full bg-blue-500"></div>
//   //             )}
//   //           </div>
//   //         ))}
//   //       </div>
//   //     </div>
//   //   );
//   // }

//   const currentCustomer = customers[chatId];

//   return (
//     <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 mx-auto my-6 overflow-hidden">
//       {/* Chat header */}
//       <div className="flex items-center p-4 border-b border-gray-200 bg-gray-50">
//         {/* <Button
//           variant="ghost"
//           size="icon"
//           className="mr-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//           onClick={() => navigate('/sellerprofile')}
//         >
//           <ArrowLeft size={20} />
//         </Button> */}
//         <div className="relative mr-4">
//           <Avatar>
//             <AvatarImage src={currentCustomer.avatar} />
//             <AvatarFallback className="bg-blue-100 text-blue-600">
//               {currentCustomer.name.split(' ').map(n => n[0]).join('')}
//             </AvatarFallback>
//           </Avatar>
//           {currentCustomer.lastSeen === 'Online' && (
//             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
//           )}
//         </div>
//         <div className="flex-1 min-w-0">
//           <h3 className="font-medium text-gray-800">{currentCustomer.name}</h3>
//           <div className="flex items-center">
//             {currentCustomer.lastSeen === 'Online' ? (
//               <>
//                 <span className="text-xs text-gray-500">Online now</span>
//               </>
//             ) : (
//               <span className="text-xs text-gray-500">Last seen {currentCustomer.lastSeen}</span>
//             )}
//           </div>
//         </div>
//         <div className="flex items-center">
//           <div className="mr-4 text-right hidden sm:block">
//             <p className="text-xs text-gray-500">Order</p>
//             <p className="text-sm font-medium text-gray-700">{currentCustomer.product}</p>
//             <p className="text-xs text-gray-500">{currentCustomer.productPrice}</p>
//           </div>
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               >
//                 <MoreVertical size={20} />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end">
//               <DropdownMenuItem>View Order Details</DropdownMenuItem>
//               <DropdownMenuItem>Mark as Unread</DropdownMenuItem>
//               <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
//               <DropdownMenuItem className="text-red-600">Delete Conversation</DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>

//       {/* Chat messages */}
//       <div
//         className="flex-1 p-6 overflow-y-auto bg-[#f9fafb]"
//         style={{ maxHeight: 'calc(100vh - 220px)' }}
//       >
//         <div className="space-y-4">
//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`flex ${msg.sender === 'seller' ? 'justify-end' : 'justify-start'}`}
//             >
//               <div
//                 className={`max-w-xs md:max-w-md rounded-xl px-4 py-3 ${
//                   msg.sender === 'seller'
//                     ? 'bg-blue-600 text-white rounded-br-none'
//                     : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
//                 }`}
//               >
//                 {renderMessageContent(msg)}
//                 <p className={`text-xs mt-2 text-right ${
//                   msg.sender === 'seller' ? 'text-blue-200' : 'text-gray-500'
//                 }`}>
//                   {msg.time}
//                 </p>
//               </div>
//             </div>
//           ))}
//           {isTyping && (
//             <div className="flex justify-start">
//               <div className="bg-white text-gray-800 rounded-xl rounded-bl-none px-4 py-3 border border-gray-200">
//                 <div className="flex items-center space-x-2">
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
//                   <span className="text-xs text-gray-500 ml-1">typing...</span>
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {/* Message input */}
//       <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 bg-white">
//         <div className="flex items-center gap-2">
//           <Button
//             type="button"
//             variant="ghost"
//             size="icon"
//             className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//           >
//             <Paperclip size={20} />
//           </Button>
//           <Button
//             type="button"
//             variant="ghost"
//             size="icon"
//             className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//           >
//             <Smile size={20} />
//           </Button>
//           <Input
//             type="text"
//             placeholder="Type your message..."
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             className="flex-1 py-3 px-4 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
//           />
//           {message ? (
//             <Button
//               type="submit"
//               size="default"
//               className="px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
//             >
//               <Send size={18} className="mr-2" />
//               Send
//             </Button>
//           ) : (
//             <Button
//               type="button"
//               variant="ghost"
//               size="icon"
//               className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//             >
//               <Mic size={20} />
//             </Button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ChatPage;

// import React, { useState, useEffect, useRef } from 'react';
// import { Send, MoreVertical, Paperclip, Mic, Smile } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { Button } from '../components/ui/button';
// import { Input } from '../components/ui/input';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger
// } from '../components/ui/dropdown-menu';

// const ChatPage = () => {
//   const { chatId } = useParams();
//   const navigate = useNavigate();
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);
// const {userId }= localStorage.getItem('userId');
// console.log(userId);

//   const customers = {
//     '1': {
//       id: 1,
//       name: 'Alex Johnson',
//       avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
//       lastSeen: 'Online',
//       product: 'Wireless Headphones',
//       productPrice: '$129.99',
//       orderStatus: 'Shipped'
//     },
//     '2': {
//       id: 2,
//       name: 'Sarah Williams',
//       avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
//       lastSeen: '2 hours ago',
//       product: 'Smart Watch',
//       productPrice: '$199.99',
//       orderStatus: 'Delivered'
//     },
//     '3': {
//       id: 3,
//       name: 'Michael Brown',
//       avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
//       lastSeen: 'Yesterday',
//       product: 'Bluetooth Speaker',
//       productPrice: '$89.99',
//       orderStatus: 'Processing'
//     }
//   };

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/api/chat/messages/${chatId}`);
//         setMessages(res.data.messages || []);
//       } catch (err) {
//         console.error('Error fetching messages:', err);
//       }
//     };

//     if (chatId) fetchMessages();
//   }, [chatId]);

//   const handleSendMessage = async (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;

//     const customer = customers[chatId];
//     if (!customer) return alert('Invalid customer');

//     // ✅ Replace with auth-based logic as needed
//     const userId = parseInt(localStorage.getItem('userId'), 10); // e.g. 101

//     if (!userId) {
//       alert('User not logged in');
//       return;
//     }

//     const msgData = {
//       chat_id: chatId,
//       msg_owner: userId,
//       sender: userId,
//       recipient: customer.id,
//       msg_text: message,
//       msg_type: 'text'
//     };

//     console.log('Sending:', msgData);

//     try {
//       const res = await axios.post('http://localhost:3000/api/chat/message/send', msgData);
//       if (res.data.success) {
//         const newMsg = {
//           id: res.data.messageId,
//           ...msgData,
//           msg_date: Date.now()
//         };
//         setMessages((prev) => [...prev, newMsg]);
//         setMessage('');
//         scrollToBottom();
//       }
//     } catch (err) {
//       console.error('Error sending message:', err);
//     }
//   };

//   const renderMessageContent = (msg) => {
//     switch (msg.msg_type || msg.type) {
//       case 'image':
//         return (
//           <img src="https://via.placeholder.com/300x200" alt="Attachment" className="w-full h-auto max-w-xs rounded-lg border" />
//         );
//       case 'link':
//         return (
//           <a href={msg.msg_text} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
//             {msg.msg_text}
//           </a>
//         );
//       case 'info':
//         return (
//           <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg inline-block">
//             <p className="font-medium">{msg.msg_text}</p>
//             <p className="text-xs mt-1">Tracking Number</p>
//           </div>
//         );
//       default:
//         return msg.msg_text || msg.text;
//     }
//   };

//   const currentCustomer = customers[chatId];
//   if (!currentCustomer) return <p className="p-6">Invalid customer</p>;

//   return (
//     <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 mx-auto my-6 overflow-hidden">
//       {/* Header */}
//       <div className="flex items-center p-4 border-b border-gray-200 bg-gray-50">
//         <div className="relative mr-4">
//           <Avatar>
//             <AvatarImage src={currentCustomer.avatar} />
//             <AvatarFallback>
//               {currentCustomer.name.split(' ').map(n => n[0]).join('')}
//             </AvatarFallback>
//           </Avatar>
//           {currentCustomer.lastSeen === 'Online' && (
//             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
//           )}
//         </div>
//         <div className="flex-1">
//           <h3 className="font-medium text-gray-800">{currentCustomer.name}</h3>
//           <span className="text-xs text-gray-500">
//             {currentCustomer.lastSeen === 'Online' ? 'Online now' : `Last seen ${currentCustomer.lastSeen}`}
//           </span>
//         </div>
//         <div className="mr-4 text-right hidden sm:block">
//           <p className="text-xs text-gray-500">Order</p>
//           <p className="text-sm font-medium text-gray-700">{currentCustomer.product}</p>
//           <p className="text-xs text-gray-500">{currentCustomer.productPrice}</p>
//         </div>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" size="icon">
//               <MoreVertical size={20} />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuItem>View Order Details</DropdownMenuItem>
//             <DropdownMenuItem>Mark as Unread</DropdownMenuItem>
//             <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
//             <DropdownMenuItem className="text-red-600">Delete Conversation</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 p-6 overflow-y-auto bg-[#f9fafb] max-h-[calc(100vh-220px)]">
//         <div className="space-y-4">
//           {messages.map((msg) => (
//             <div key={msg.id} className={`flex ${msg.sender === userId ? 'justify-end' : 'justify-start'}`}>
//               <div
//                 className={`max-w-xs md:max-w-md rounded-xl px-4 py-3 ${
//                   msg.sender === userId
//                     ? 'bg-blue-600 text-white rounded-br-none'
//                     : 'bg-white text-gray-800 rounded-bl-none border'
//                 }`}
//               >
//                 {renderMessageContent(msg)}
//                 <p className="text-xs mt-2 text-right">
//                   {new Date(msg.msg_date).toLocaleTimeString([], {
//                     hour: '2-digit',
//                     minute: '2-digit'
//                   })}
//                 </p>
//               </div>
//             </div>
//           ))}
//           {isTyping && (
//             <div className="flex justify-start">
//               <div className="bg-white text-gray-800 rounded-xl rounded-bl-none px-4 py-3 border border-gray-200">
//                 <div className="flex items-center space-x-2">
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-200" />
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-400" />
//                   <span className="text-xs text-gray-500 ml-1">typing...</span>
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {/* Input */}
//       <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 bg-white">
//         <div className="flex items-center gap-2">
//           <Button type="button" variant="ghost" size="icon">
//             <Paperclip size={20} />
//           </Button>
//           <Button type="button" variant="ghost" size="icon">
//             <Smile size={20} />
//           </Button>
//           <Input
//             type="text"
//             placeholder="Type your message..."
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             className="flex-1 py-3 px-4 rounded-xl border-gray-300 focus:border-blue-500"
//           />
//           {message ? (
//             <Button type="submit" size="default" className="px-4 py-3 rounded-xl bg-blue-600 text-white">
//               <Send size={18} className="mr-2" /> Send
//             </Button>
//           ) : (
//             <Button type="button" variant="ghost" size="icon">
//               <Mic size={20} />
//             </Button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ChatPage;

// import React, { useState, useEffect, useRef } from 'react';
// import { Send, MoreVertical, Paperclip, Mic, Smile } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { Button } from '../components/ui/button';
// import { Input } from '../components/ui/input';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger
// } from '../components/ui/dropdown-menu';

// const ChatPage = () => {
//   const { userId,chatId } = useParams();
//   const navigate = useNavigate();
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);
//   // const userId = parseInt(localStorage.getItem('userId'), 10);
// console.log(userId);

//   const customers = {
//     '1': {
//       id: 1,
//       name: 'Alex Johnson',
//       avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
//       lastSeen: 'Online',
//       product: 'Wireless Headphones',
//       productPrice: '$129.99',
//       orderStatus: 'Shipped'
//     },
//     '2': {
//       id: 2,
//       name: 'Sarah Williams',
//       avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
//       lastSeen: '2 hours ago',
//       product: 'Smart Watch',
//       productPrice: '$199.99',
//       orderStatus: 'Delivered'
//     },
//     '3': {
//       id: 3,
//       name: 'Michael Brown',
//       avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
//       lastSeen: 'Yesterday',
//       product: 'Bluetooth Speaker',
//       productPrice: '$89.99',
//       orderStatus: 'Processing'
//     }
//   };

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/api/chat/messages/${chatId}`);
//         setMessages(res.data.messages || []);
//       } catch (err) {
//         console.error('Error fetching messages:', err);
//       }
//     };

//     if (chatId) fetchMessages();
//   }, [chatId]);

//   const handleSendMessage = async (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;

//     const customer = customers[chatId];
//     if (!customer) return alert('Invalid customer');

//     // if (!userId) {
//     //   alert('User not logged in');
//     //   return;
//     // }

//     const msgData = {
//       chat_id: chatId,
//       sender: userId,
//       recipient: customer.id,
//       msg_text: message
//     };

//     try {
//       const res = await axios.post('http://localhost:3000/api/chat/message/send', msgData);
//       if (res.data.success) {
//         const newMsg = res.data.message;
//         setMessages((prev) => [...prev, newMsg]);
//         setMessage('');
//         scrollToBottom();
//       }
//     } catch (err) {
//       console.error('Error sending message:', err);
//     }
//   };

//   const renderMessageContent = (msg) => {
//     return msg.msg_text || msg.text;
//   };

//   const currentCustomer = customers[chatId];
//   if (!currentCustomer) return <p className="p-6">Invalid customer</p>;

//   return (
//     <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200 mx-auto my-6 overflow-hidden">
//       {/* Header */}
//       <div className="flex items-center p-4 border-b border-gray-200 bg-gray-50">
//         <div className="relative mr-4">
//           <Avatar>
//             <AvatarImage src={currentCustomer.avatar} />
//             <AvatarFallback>
//               {currentCustomer.name.split(' ').map(n => n[0]).join('')}
//             </AvatarFallback>
//           </Avatar>
//           {currentCustomer.lastSeen === 'Online' && (
//             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
//           )}
//         </div>
//         <div className="flex-1">
//           <h3 className="font-medium text-gray-800">{currentCustomer.name}</h3>
//           <span className="text-xs text-gray-500">
//             {currentCustomer.lastSeen === 'Online' ? 'Online now' : `Last seen ${currentCustomer.lastSeen}`}
//           </span>
//         </div>
//         <div className="mr-4 text-right hidden sm:block">
//           <p className="text-xs text-gray-500">Order</p>
//           <p className="text-sm font-medium text-gray-700">{currentCustomer.product}</p>
//           <p className="text-xs text-gray-500">{currentCustomer.productPrice}</p>
//         </div>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" size="icon">
//               <MoreVertical size={20} />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuItem>View Order Details</DropdownMenuItem>
//             <DropdownMenuItem>Mark as Unread</DropdownMenuItem>
//             <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
//             <DropdownMenuItem className="text-red-600">Delete Conversation</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 p-6 overflow-y-auto bg-[#f9fafb] max-h-[calc(100vh-220px)]">
//         <div className="space-y-4">
//           {messages.map((msg) => (
//             <div key={msg.id} className={`flex ${msg.sender === userId ? 'justify-end' : 'justify-start'}`}>
//               <div
//                 className={`max-w-xs md:max-w-md rounded-xl px-4 py-3 ${
//                   msg.sender === userId
//                     ? 'bg-blue-600 text-white rounded-br-none'
//                     : 'bg-white text-gray-800 rounded-bl-none border'
//                 }`}
//               >
//                 {renderMessageContent(msg)}
//                 <p className="text-xs mt-2 text-right">
//                   {new Date(msg.msg_date * 1000).toLocaleTimeString([], {
//                     hour: '2-digit',
//                     minute: '2-digit'
//                   })}
//                 </p>
//               </div>
//             </div>
//           ))}
//           {isTyping && (
//             <div className="flex justify-start">
//               <div className="bg-white text-gray-800 rounded-xl rounded-bl-none px-4 py-3 border border-gray-200">
//                 <div className="flex items-center space-x-2">
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-200" />
//                   <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-400" />
//                   <span className="text-xs text-gray-500 ml-1">typing...</span>
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {/* Input */}
//       <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 bg-white">
//         <div className="flex items-center gap-2">
//           <Button type="button" variant="ghost" size="icon">
//             <Paperclip size={20} />
//           </Button>
//           <Button type="button" variant="ghost" size="icon">
//             <Smile size={20} />
//           </Button>
//           <Input
//             type="text"
//             placeholder="Type your message..."
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             className="flex-1 py-3 px-4 rounded-xl border-gray-300 focus:border-blue-500"
//           />
//           {message ? (
//             <Button type="submit" size="default" className="px-4 py-3 rounded-xl bg-blue-600 text-white">
//               <Send size={18} className="mr-2" /> Send
//             </Button>
//           ) : (
//             <Button type="button" variant="ghost" size="icon">
//               <Mic size={20} />
//             </Button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ChatPage;

// import React, { useState, useEffect, useRef } from "react";
// import io from "socket.io-client";
// const socket = io.connect("http://localhost:3000");
// import { Input } from "../components/ui/input";
// import { Button } from "../components/ui/button";
// import { Send, LogIn } from "lucide-react";
// import { Card, CardHeader, CardContent, CardFooter } from "../components/ui/card";

// const ChatPage = () => {
//   const [userName, setUserName] = useState("");
//   const [room, setRoom] = useState("");
//   const [currentMessage, setCurrentMessage] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [isJoined, setIsJoined] = useState(false);
//   const messagesEndRef = useRef(null);

//   const joinRoom = () => {
//     if (userName.trim() !== "" && room.trim() !== "") {
//       socket.emit("join_room", { userName, room });
//       setIsJoined(true);
//     }
//   };

//   const sendMessage = async () => {
//     if (currentMessage.trim() !== "") {
//       const messageData = {
//         room,
//         author: userName,
//         message: currentMessage,
//         time: new Date(Date.now()).getHours() + ":" + 
//               String(new Date(Date.now()).getMinutes()).padStart(2, '0')
//       };
//       await socket.emit("send_message", messageData);
//       setMessages(prev => [...prev, messageData]);
//       setCurrentMessage("");
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       sendMessage();
//     }
//   };

//   useEffect(() => {
//     socket.on("receive_message", (data) => {
//       setMessages(prev => [...prev, data]);
//     });

//     return () => {
//       socket.off("receive_message");
//     };
//   }, []);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
//       <Card className="w-full max-w-md shadow-lg rounded-xl overflow-hidden">
//         {!isJoined ? (
//           <>
//             <CardHeader className="bg-[#087096] text-white p-6">
//               <h2 className="text-2xl font-bold text-center">Join Chat Room</h2>
//             </CardHeader>
//             <CardContent className="p-6 space-y-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Your Name
//                 </label>
//                 <Input
//                   type="text"
//                   placeholder="Enter your name"
//                   value={userName}
//                   onChange={(e) => setUserName(e.target.value)}
//                   className="w-full"
//                 />
//               </div>
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Room ID
//                 </label>
//                 <Input
//                   type="text"
//                   placeholder="Enter room ID"
//                   value={room}
//                   onChange={(e) => setRoom(e.target.value)}
//                   className="w-full"
//                 />
//               </div>
//               <Button
//                 className="w-full bg-[#087096] hover:bg-[#065a7a] h-12 mt-4"
//                 onClick={joinRoom}
//                 disabled={!userName.trim() || !room.trim()}
//               >
//                 <LogIn className="mr-2 h-4 w-4" />
//                 Join Room
//               </Button>
//             </CardContent>
//           </>
//         ) : (
//           <>
//             <CardHeader className="bg-[#087096] text-white p-4">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-lg font-semibold">Room: {room}</h2>
//                 <div className="text-sm">Welcome, {userName}!</div>
//               </div>
//             </CardHeader>
//             <CardContent className="p-4 h-80 overflow-y-auto bg-white">
//               <div className="space-y-3">
//                 {messages.length === 0 ? (
//                   <div className="text-center text-gray-500 py-8">
//                     No messages yet. Say hello!
//                   </div>
//                 ) : (
//                   messages.map((msg, index) => (
//                     <div
//                       key={index}
//                       className={`flex ${msg.author === userName ? 'justify-end' : 'justify-start'}`}
//                     >
//                       <div
//                         className={`max-w-xs px-4 py-2 rounded-lg ${msg.author === userName 
//                           ? 'bg-[#087096] text-white rounded-br-none' 
//                           : 'bg-gray-100 rounded-bl-none'}`}
//                       >
//                         <div className="font-medium text-sm">
//                           {msg.author === userName ? 'You' : msg.author}
//                         </div>
//                         <div>{msg.message}</div>
//                         <div className="text-xs opacity-80 text-right mt-1">
//                           {msg.time}
//                         </div>
//                       </div>
//                     </div>
//                   ))
//                 )}
//                 <div ref={messagesEndRef} />
//               </div>
//             </CardContent>
//             <CardFooter className="p-4 bg-gray-50 border-t">
//               <div className="flex w-full items-center gap-2">
//                 <Input
//                   type="text"
//                   placeholder="Type your message..."
//                   value={currentMessage}
//                   onChange={(e) => setCurrentMessage(e.target.value)}
//                   onKeyPress={handleKeyPress}
//                   className="flex-1"
//                 />
//                 <Button
//                   size="icon"
//                   className="bg-[#087096] hover:bg-[#065a7a] h-10 w-10"
//                   onClick={sendMessage}
//                   disabled={!currentMessage.trim()}
//                 >
//                   <Send className="h-4 w-4" />
//                 </Button>
//               </div>
//             </CardFooter>
//           </>
//         )}
//       </Card>
//     </div>
//   );
// };

// export default ChatPage;

import React from 'react'

const Chatpage = () => {
  return (
    <div>
      chat page 
    </div>
  )
}

export default Chatpage
