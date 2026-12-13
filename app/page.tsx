'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface ChatPreview { name: string; last_message: string; time: string; }
interface User { name: string; }

export default function ChatListPage() {
  const [activeNav, setActiveNav] = useState<'chats' | 'updates' | 'new' | 'communities' | 'calls'>('chats');
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'favorites' | 'groups'>('all');
  const [chats, setChats] = useState<ChatPreview[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal ke liye states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [newUsername, setNewUsername] = useState('');
  
  // Apna naam (test ke liye Prince, baad mein login se aayega)
  const MY_USERNAME = "Prince";

  // Chats fetch karein
  const fetchChats = () => {
    fetch('https://pavogram-backend-1.onrender.com/api/chats')
      .then(res => res.json())
      .then(data => { setChats(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  // Users fetch karein
  const fetchUsers = () => {
    fetch('https://pavogram-backend-1.onrender.com/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchChats();
    fetchUsers(); // Pehli baar users bhi load karein
  }, []);

  // Naya user register karein
  const handleRegister = () => {
    if (!newUsername.trim()) return;
    fetch('https://pavogram-backend-1.onrender.com/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newUsername })
    }).then(() => {
      setNewUsername('');
      fetchUsers(); // List refresh karein
    });
  };

  // Jab kisi user par click karein (modal se ya chat list se)
  const startChat = (userName: string) => {
    window.location.href = `/chat?user=${userName}&me=${MY_USERNAME}`;
  };

  // ... (Stories, TabClass, NavClass same rahenge jo pehle the) ...
  const stories = [
    { name: "In meeting", img: "https://i.pravatar.cc/150?img=1" },
    { name: "Active", img: "https://i.pravatar.cc/150?img=2" },
    { name: "Travel", img: "https://i.pravatar.cc/150?img=3" },
  ];

  const tabClass = (tab: typeof activeTab) =>
    `px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
      activeTab === tab ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm' : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
    }`;

  return (
    <div className="no-hover-page flex flex-col h-screen max-w-md mx-auto bg-[#F8F9FA] relative font-sans overflow-hidden">
      {/* Header, Stories, Search, Tabs (Same as before) */}
      
      <header className="flex items-center justify-between px-4 py-3 bg-[#F8F9FA] sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img src="/pavogram-logo.png" alt="Logo" className="w-7 h-7 rounded-lg object-contain" />
          <h1 className="text-[20px] font-bold text-[#0D1017] tracking-tight">Pavogram</h1>
        </div>
      </header>

      <div className="flex gap-4 overflow-x-auto px-4 py-1 pb-3" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {stories.map((story, index) => (
          <div key={index} className="story-item flex flex-col items-center flex-shrink-0">
            <div className="relative p-[2px] rounded-full border-[1.5px] border-[#5B46F6]">
              <img src={story.img} alt={story.name} className="w-[46px] h-[46px] rounded-full border-2 border-[#F8F9FA] object-cover" />
            </div>
            <span className="text-[10px] font-medium text-gray-600 mt-1">{story.name}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 px-4 py-1.5 overflow-x-auto">
        <button onClick={() => setActiveTab('all')} className={tabClass('all')}>All</button>
        <button onClick={() => setActiveTab('unread')} className={tabClass('unread')}>Unread</button>
      </div>

      {/* CHAT LIST */}
      <div className="flex-1 overflow-y-auto bg-white pb-28" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {loading ? (
          <div className="text-center py-5 text-gray-500">Loading chats...</div>
        ) : chats.length === 0 ? (
          <div className="text-center py-5 text-gray-500">No chats yet. Start messaging!</div>
        ) : (
          chats.map((chat, index) => (
            <div key={index} onClick={() => startChat(chat.name)} className="chat-row flex items-center px-4 py-3 cursor-pointer">
              <img src={`https://i.pravatar.cc/150?u=${chat.name}`} alt={chat.name} className="w-[46px] h-[46px] rounded-full object-cover mr-4 flex-shrink-0" />
              <div className="flex-1 border-b border-gray-100 pb-3 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h3 className="font-semibold text-[#0D1017] text-[15px] truncate">{chat.name}</h3>
                  <span className="text-[11px] text-gray-500 flex-shrink-0 ml-2">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[13px] text-gray-500 truncate pr-2">{chat.last_message}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BOTTOM NAVIGATION (With Floating Button) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 select-none">
        <div className="absolute -top-[20px] left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={() => setIsModalOpen(true)} // Modal open karega
            className="fab-btn w-[56px] h-[56px] rounded-full bg-[#5B46F6] flex items-center justify-center text-[#5B46F6] outline-none"
          >
             {/* SVG yahan aayega jo pehle tha */}
             <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="white" /><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m4.64 6.8c-.15 1.58-.8 5.42-1.130 7.19c-.14.75-.42 1-.68 1.03c-.58.05-1.02-.38-1.58-.75c-.88-.58-1.380-.94-2.230-1.5c-.99-.65-.35-1.01.22-1.59c.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02c-.09.02-1.49.95-4.22 2.79c-.4.27-.76.41-1.08.4c-.36-.01-1.04-.2-1.55-.37c-.63-.2-1.12-.31-1.08-.66c.02-.18.27-.36.74-.55c2.92-1.27 4.86-2.11 5.83-2.51c2.78-1.16 3.35-1.36 3.73-1.36c.08 0 .27.02.39.12c.1.08.13.19.14.27c-.01.06.01.24 0 .38" /></svg>
          </button>
        </div>
        {/* ... aapka baaki bottom nav code yahan aayega ... */}
      </div>

      {/* 🚀 NEW CHAT / USERS MODAL */}
      {isModalOpen && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-4 pb-20 sm:pb-4">
          <div className="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-[#0D1017]">Start New Chat</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 text-xl font-bold">✕</button>
            </div>
            
            {/* Naya User Register karne ka option */}
            <div className="flex gap-2 mb-4">
              <input 
                type="text" 
                placeholder="New user name..." 
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:border-[#5B46F6] text-sm"
              />
              <button onClick={handleRegister} className="bg-[#00D2BB] text-white px-4 py-2 rounded-xl font-bold text-sm">Add</button>
            </div>

            <p className="text-xs font-semibold text-gray-400 mb-2">ALL USERS</p>
            
            {/* Users ki list */}
            <div className="max-h-60 overflow-y-auto space-y-2">
              {users.length === 0 ? (
                <p className="text-center text-gray-400 text-sm">No users found.</p>
              ) : (
                users.map((user, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => startChat(user.name)} // User par click karte hi chat start hogi
                    className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer"
                  >
                    <img src={`https://i.pravatar.cc/150?u=${user.name}`} alt={user.name} className="w-10 h-10 rounded-full" />
                    <span className="font-semibold text-[#0D1017]">{user.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}