'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// Message ka structure define kar rahe hain
interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
}

export default function ChatRoomPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    // Thode dummy messages shuru mein dikhane ke liye
    { id: '1', text: 'Hi, Pavogram ka naya design kaisa lag raha hai?', sender: 'them', time: '10:20 AM' },
    { id: '2', text: 'Bahut badhiya! Pure white background aur brand colors ekdum clean lag rahe hain.', sender: 'me', time: '10:21 AM' },
  ]);
  const [input, setInput] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Render ka live WebSocket URL
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'wss://pavogram-backend-1.onrender.com/ws';
    ws.current = new WebSocket(wsUrl);

    ws.current.onopen = () => {
      console.log("✅ Connected to Pavogram Backend!");
      setIsConnected(true);
    };

    ws.current.onmessage = (event) => {
      console.log("📩 Message from server: ", event.data);
      // Jab backend se message aaye, use list mein add karein
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: event.data, sender: 'them', time: now }
      ]);
    };

    ws.current.onclose = () => {
      console.log("❌ Disconnected from server");
      setIsConnected(false);
    };

    // Cleanup on unmount
    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = () => {
    if (ws.current && input.trim() !== "" && ws.current.readyState === WebSocket.OPEN) {
      // Backend ko message bhejein
      ws.current.send(input);
      
      // Apne UI mein message add karein (sender 'me')
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), text: input, sender: 'me', time: now }
      ]);
      
      setInput(""); // Input clear karein
    } else {
      alert("Server se connection nahi hai ya message khali hai!");
    }
  };

  // Enter key dabane par message send ho
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#F4F5F9] relative font-sans overflow-hidden">

      {/* 1. HEADER */}
      <header className="flex items-center justify-between px-3 py-2.5 bg-white shadow-sm z-10 sticky top-0">
        <div className="flex items-center gap-2">
          <Link href="/" className="p-1 -ml-1 text-gray-600 hover:text-gray-900 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </Link>

          <img src="https://i.pravatar.cc/150?img=9" alt="Anya Sharma" className="w-9 h-9 rounded-full object-cover ml-1" />

          <div className="flex flex-col">
            <h2 className="text-[15px] font-bold text-[#0D1017] leading-tight">Anya Sharma</h2>
            <span className={`text-[10px] font-medium ${isConnected ? 'text-[#00D2BB]' : 'text-gray-400'}`}>
              {isConnected ? 'Encrypted & instant (Online)' : 'Connecting...'}
            </span>
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4 text-[#0D1017]">
          <button className="hover:text-[#5B46F6] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
            </svg>
          </button>
          <button className="hover:text-[#5B46F6] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.910a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </button>
          <button className="hover:text-[#5B46F6] transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="12" cy="19" r="2"></circle>
            </svg>
          </button>
        </div>
      </header>

      {/* 2. CHAT MESSAGES AREA */}
      <div className="flex-1 overflow-y-auto p-4 pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        
        <div className="flex justify-center mb-4">
          <span className="bg-white/80 text-gray-500 text-[10px] px-3 py-1 rounded-full shadow-sm">Today</span>
        </div>

        {/* Dynamic Messages Mapping */}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'} mb-3`}>
            <div className={`${
              msg.sender === 'me' 
                ? 'bg-[#5B46F6] text-white rounded-tr-sm' 
                : 'bg-white text-[#0D1017] rounded-tl-sm'
              } px-3.5 py-2.5 rounded-2xl shadow-sm max-w-[85%] text-[13px] leading-relaxed relative`}
            >
              {msg.text}
              <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === 'me' ? 'text-blue-200' : 'text-gray-400'}`}>
                <span className="text-[9px]">{msg.time}</span>
                {msg.sender === 'me' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M18 6L7 17l-5-5"></path><path d="M22 6L11 17"></path>
                  </svg>
                )}
              </div>
            </div>
          </div>
        ))}
        {/* Auto scroll target */}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. INPUT AREA */}
      <div className="bg-white p-2.5 border-t border-gray-100 z-20 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center bg-[#F4F5F9] rounded-full px-3 py-2">
            <button className="text-gray-400 hover:text-[#5B46F6] mr-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line>
              </svg>
            </button>
            <input 
              type="text" 
              placeholder="Type a message..." 
              className="bg-transparent outline-none w-full text-[14px] text-[#0D1017] placeholder-gray-400"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button className="text-gray-400 hover:text-[#5B46F6] ml-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
              </svg>
            </button>
            <button className="text-gray-400 hover:text-[#5B46F6] ml-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle>
              </svg>
            </button>
          </div>

          {/* Send Button (Ab ye Clickable hai) */}
          <button 
            onClick={sendMessage}
            className="w-11 h-11 bg-[#5B46F6] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#4a37d8] transition-colors flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 -ml-0.5">
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  );
}