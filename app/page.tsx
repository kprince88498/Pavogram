'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface ChatPreview {
  name: string;
  last_message: string;
  time: string;
}

export default function ChatListPage() {
  const [activeNav, setActiveNav] = useState<'chats' | 'updates' | 'new' | 'communities' | 'calls'>('chats');
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'favorites' | 'groups'>('all');
  const [chats, setChats] = useState<ChatPreview[]>([]);
  const [loading, setLoading] = useState(true);

  // Backend se chats fetch karein
  useEffect(() => {
    // Yahan apna Render wala URL daalein (bina /ws ke)
    const backendUrl = 'https://pavogram-backend-1.onrender.com/api/chats';
    
    fetch(backendUrl)
      .then(res => res.json())
      .then(data => {
        setChats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch chats:", err);
        setLoading(false);
      });
  }, []);

  const stories = [
    { name: "In meeting", img: "https://i.pravatar.cc/150?img=1" },
    { name: "Active", img: "https://i.pravatar.cc/150?img=2" },
    { name: "Travel", img: "https://i.pravatar.cc/150?img=3" },
    { name: "Coding", img: "https://i.pravatar.cc/150?img=4" },
    { name: "Focus", img: "https://i.pravatar.cc/150?img=5" },
    { name: "Music", img: "https://i.pravatar.cc/150?img=6" },
  ];

  const tabClass = (tab: typeof activeTab) =>
    `px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
      activeTab === tab
        ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm'
        : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
    }`;

  const navClass = (nav: typeof activeNav) =>
    `flex flex-col items-center justify-center flex-1 min-w-0 h-full pt-1 outline-none whitespace-nowrap [&>svg]:w-[25px] [&>svg]:h-[25px] ${
      activeNav === nav ? 'nav-btn-active text-[#5B46F6]' : 'nav-btn-inactive text-[#6B7280]'
    }`;

  return (
    <div className="no-hover-page flex flex-col h-screen max-w-md mx-auto bg-[#F8F9FA] relative font-sans overflow-hidden">
      <style>{`
        /* Aapke purane CSS styles same rahenge */
        .no-hover-page, .no-hover-page * { -webkit-tap-highlight-color: transparent !important; transition: none !important; }
        .no-hover-page button:hover, .no-hover-page .chat-row:hover { transform: none !important; background-color: transparent !important; }
        .no-hover-page .nav-btn-inactive:hover { color: #6B7280 !important; }
        .no-hover-page .nav-btn-active:hover { color: #5B46F6 !important; }
      `}</style>

      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#F8F9FA] sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img src="/pavogram-logo.png" alt="Logo" className="w-7 h-7 rounded-lg object-contain" />
          <h1 className="text-[20px] font-bold text-[#0D1017] tracking-tight">Pavogram</h1>
        </div>
        <div className="flex items-center gap-5 text-[#0D1017]">
          <button className="hover:text-[#5B46F6]">🔄</button>
          <button className="hover:text-[#5B46F6]">📷</button>
          <button className="hover:text-[#5B46F6]">⋮</button>
        </div>
      </header>

      {/* STORIES */}
      <div className="flex gap-4 overflow-x-auto px-4 py-1 pb-3" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {stories.map((story, index) => (
          <div key={index} className="story-item flex flex-col items-center flex-shrink-0">
            <div className="relative p-[2px] rounded-full border-[1.5px] border-[#5B46F6]">
              <img src={story.img} alt={story.name} className="w-[46px] h-[46px] rounded-full border-2 border-[#F8F9FA] object-cover" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#00D2BB] border-2 border-white rounded-full"></div>
            </div>
            <span className="text-[10px] font-medium text-gray-600 mt-1">{story.name}</span>
          </div>
        ))}
      </div>

      {/* AI SEARCH BAR */}
      <div className="px-4 py-2">
        <div className="flex items-center bg-white border border-gray-200 rounded-full px-4 py-2.5 text-sm text-gray-400 shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00D2BB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 flex-shrink-0">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#00D2BB" fillOpacity="0.2" />
          </svg>
          <input type="text" placeholder="Ask Pavogram AI or search chats..." className="bg-transparent outline-none w-full text-[#0D1017]" />
        </div>
      </div>

      {/* TABS */}
      <div className="flex items-center gap-2 px-4 py-1.5 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <button onClick={() => setActiveTab('all')} className={tabClass('all')}>All</button>
        <button onClick={() => setActiveTab('unread')} className={tabClass('unread')}>Unread</button>
        <button onClick={() => setActiveTab('favorites')} className={tabClass('favorites')}>Favorites</button>
        <button onClick={() => setActiveTab('groups')} className={tabClass('groups')}>Groups</button>
      </div>

      {/* CHAT LIST (Dynamic Data) */}
      <div className="flex-1 overflow-y-auto bg-white pb-28" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {loading ? (
          <div className="flex justify-center items-center h-full text-gray-500 text-sm">Loading chats...</div>
        ) : chats.length === 0 ? (
          <div className="flex justify-center items-center h-full text-gray-500 text-sm">No chats yet. Start messaging!</div>
        ) : (
          chats.map((chat, index) => (
            // Har chat par click karne se us user ka chat khulega
            <Link href={`/chat?user=${chat.name}`} key={index} className="chat-row flex items-center px-4 py-3 cursor-pointer">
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
            </Link>
          ))
        )}
      </div>

      {/* BOTTOM NAVIGATION (Aapka purana design) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 select-none">
        <div className="relative w-full h-[72px] flex" style={{ filter: 'drop-shadow(0 -2px 6px rgba(0,0,0,0.05))' }}>
          <div className="flex-1 min-w-0 h-full bg-white rounded-tl-[28px] flex items-center pl-1">
            <button onClick={() => setActiveNav('chats')} className={navClass('chats')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3.5C7.03 3.5 3 7.19 3 11.74C3 13.79 3.81 15.66 5.15 17.1C5.34 17.31 5.42 17.6 5.36 17.88L4.78 20.55C4.68 21.02 5.14 21.41 5.58 21.22L8.49 19.95C8.72 19.85 8.98 19.84 9.22 19.91C10.1 20.17 11.03 20.31 12 20.31C16.97 20.31 21 16.62 21 12.07C21 7.19 16.97 3.5 12 3.5Z" fill={activeNav === 'chats' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={activeNav === 'chats' ? '1.6' : '2'} strokeLinejoin="round"/></svg>
              <span className={`text-[11px] mt-1 ${activeNav === 'chats' ? 'font-bold' : 'font-medium'}`}>Chats</span>
            </button>
            <button onClick={() => setActiveNav('updates')} className={navClass('updates')} style={{ position: 'relative', left: 8 }}>
               <span className={`text-[11px] mt-1 ${activeNav === 'updates' ? 'font-bold' : 'font-medium'}`}>Updates</span>
            </button>
          </div>
          <svg width="100" height="72" viewBox="0 0 100 72" className="block flex-shrink-0 -mx-px"><path d="M0,0 L2.17,0 A12,12 0 0 1 14.13,11 A36,36 0 0 0 85.87,11 A12,12 0 0 1 97.83,0 L100,0 L100,72 L0,72 Z" fill="white" /></svg>
          <div className="flex-1 min-w-0 h-full bg-white rounded-tr-[28px] flex items-center pr-1">
            <button onClick={() => setActiveNav('communities')} className={navClass('communities')} style={{ position: 'relative', left: -8 }}>
              <span className={`text-[11px] mt-1 ${activeNav === 'communities' ? 'font-bold' : 'font-medium'}`}>Communities</span>
            </button>
            <button onClick={() => setActiveNav('calls')} className={navClass('calls')}>
              <span className={`text-[11px] mt-1 ${activeNav === 'calls' ? 'font-bold' : 'font-medium'}`}>Calls</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}