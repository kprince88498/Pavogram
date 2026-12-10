
'use client';

import React, { useState } from 'react';

export default function ChatListPage() {
  const [activeNav, setActiveNav] = useState<'chats' | 'updates' | 'new' | 'communities' | 'calls'>('chats');
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'favorites' | 'groups'>('all');

  const stories = [
    { name: "In meeting", img: "https://i.pravatar.cc/150?img=1" },
    { name: "Active", img: "https://i.pravatar.cc/150?img=2" },
    { name: "Travel", img: "https://i.pravatar.cc/150?img=3" },
    { name: "Coding", img: "https://i.pravatar.cc/150?img=4" },
    { name: "Focus", img: "https://i.pravatar.cc/150?img=5" },
    { name: "Music", img: "https://i.pravatar.cc/150?img=6" },
  ];

  const chats = [
    { name: "Anya Sharma", msg: "Aapne meeting schedule dekh liya?", time: "10:24 AM", unread: 2, img: "https://i.pravatar.cc/150?img=9", isGroup: false, isRead: false },
    { name: "Rahul Verma", msg: "Draft: Project details are ready", time: "09:45 AM", unread: 0, img: "https://i.pravatar.cc/150?img=11", isGroup: false, isRead: true },
    { name: "Pavogram Dev Team", msg: "Amit: Push the new build today", time: "09:12 AM", unread: 5, img: "https://i.pravatar.cc/150?img=12", isGroup: true, isRead: false },
    { name: "Vikram Singh", msg: "Audio message (0:14)", time: "08:30 AM", unread: 0, img: "https://i.pravatar.cc/150?img=14", isGroup: false, isRead: false },
    { name: "Neha Kapoor", msg: "See you at 7 PM! ✨", time: "08:15 AM", unread: 0, img: "https://i.pravatar.cc/150?img=16", isGroup: false, isRead: true },
  ];

  return (
    <div className="no-hover-page flex flex-col h-screen max-w-md mx-auto bg-[#F8F9FA] relative font-sans overflow-hidden">

      <style>{`
        .no-hover-page,
        .no-hover-page *,
        .no-hover-page *::before,
        .no-hover-page *::after {
          -webkit-tap-highlight-color: transparent !important;
          transition: none !important;
          transition-property: none !important;
          transition-duration: 0s !important;
          animation: none !important;
        }

        .no-hover-page button:hover,
        .no-hover-page button:focus,
        .no-hover-page button:focus-visible,
        .no-hover-page button:active,
        .no-hover-page [role="button"]:hover,
        .no-hover-page [role="button"]:focus,
        .no-hover-page [role="button"]:active,
        .no-hover-page .chat-row:hover,
        .no-hover-page .chat-row:active,
        .no-hover-page .story-item:hover,
        .no-hover-page .story-item:active {
          transform: none !important;
          scale: 1 !important;
          outline: none !important;
          box-shadow: inherit !important;
        }

        .no-hover-page .nav-btn-inactive:hover,
        .no-hover-page .nav-btn-inactive:focus,
        .no-hover-page .nav-btn-inactive:active {
          color: #6B7280 !important;
          background-color: transparent !important;
        }

        .no-hover-page .nav-btn-active:hover,
        .no-hover-page .nav-btn-active:focus,
        .no-hover-page .nav-btn-active:active {
          color: #5B46F6 !important;
          background-color: transparent !important;
        }

        .no-hover-page .tab-btn-inactive:hover,
        .no-hover-page .tab-btn-inactive:focus,
        .no-hover-page .tab-btn-inactive:active {
          background-color: #EEF0F8 !important;
          color: #374151 !important;
          border-color: #E2E6F3 !important;
        }

        .no-hover-page .tab-btn-active:hover,
        .no-hover-page .tab-btn-active:focus,
        .no-hover-page .tab-btn-active:active {
          background-color: #5B46F6 !important;
          color: #FFFFFF !important;
        }

        .no-hover-page .fab-btn:hover,
        .no-hover-page .fab-btn:focus,
        .no-hover-page .fab-btn:active {
          background-color: #5B46F6 !important;
          color: #5B46F6 !important;
        }

        .no-hover-page .chat-row:hover,
        .no-hover-page .chat-row:focus,
        .no-hover-page .chat-row:active {
          background-color: transparent !important;
        }

        /* BOTTOM NAVIGATION - U SHAPED CURVED CUTOUT */

        .bottom-nav-surface {
          position: relative;
          isolation: isolate;
          background: #FFFFFF;
          border-radius: 26px 26px 0 0;
          box-shadow: 0 -5px 22px rgba(15, 23, 42, 0.07);
        }

        /* Center U-shaped notch */
        .bottom-nav-surface::before {
          content: "";
          position: absolute;
          width: 112px;
          height: 112px;
          left: 50%;
          top: -56px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #F8F9FA;
          z-index: 0;
          pointer-events: none;
          box-shadow: 0 5px 12px rgba(15, 23, 42, 0.025);
        }

        .bottom-nav-surface > button,
        .bottom-nav-surface > div {
          position: relative;
          z-index: 1;
        }

        .bottom-nav-fab {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 30;
        }
      `}</style>

      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#F8F9FA] sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img
            src="/pavogram-logo.png"
            alt="Logo"
            className="w-7 h-7 rounded-lg object-contain"
          />
          <h1 className="text-[20px] font-bold text-[#0D1017] tracking-tight">
            Pavogram
          </h1>
        </div>

        <div className="flex items-center gap-5 text-[#0D1017]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path>
            <path d="M21 3v5h-5"></path>
          </svg>

          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>

          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2.5"></circle>
            <circle cx="12" cy="12" r="2.5"></circle>
            <circle cx="12" cy="19" r="2.5"></circle>
          </svg>
        </div>
      </header>

      {/* STORIES */}
      <div
        className="flex gap-4 overflow-x-auto px-4 py-1 pb-3"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {stories.map((story, index) => (
          <div key={index} className="story-item flex flex-col items-center flex-shrink-0">
            <div className="relative p-[2px] rounded-full border-[1.5px] border-[#5B46F6]">
              <img
                src={story.img}
                alt={story.name}
                className="w-[46px] h-[46px] rounded-full border-2 border-[#F8F9FA] object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#00D2BB] border-2 border-white rounded-full"></div>
            </div>
            <span className="text-[10px] font-medium text-gray-600 mt-1">
              {story.name}
            </span>
          </div>
        ))}
      </div>

      {/* AI SEARCH BAR */}
      <div className="px-4 py-2">
        <div className="flex items-center bg-white border border-gray-200 rounded-full px-4 py-2.5 text-sm text-gray-400 shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00D2BB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 flex-shrink-0">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#00D2BB" fillOpacity="0.2"/>
          </svg>
          <input
            type="text"
            placeholder="Ask Pavogram AI or search chats..."
            className="bg-transparent outline-none w-full text-[#0D1017]"
          />
        </div>
      </div>

      {/* TABS */}
      <div
        className="flex items-center gap-2 px-4 py-1.5 overflow-x-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
            activeTab === 'all'
              ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm'
              : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          All
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('unread')}
          className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
            activeTab === 'unread'
              ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm'
              : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H5V5h14v10z"/>
          </svg>
          Unread
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('favorites')}
          className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
            activeTab === 'favorites'
              ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm'
              : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
          </svg>
          Favorites
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('groups')}
          className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 whitespace-nowrap outline-none ${
            activeTab === 'groups'
              ? 'tab-btn-active bg-[#5B46F6] text-white shadow-sm'
              : 'tab-btn-inactive bg-[#EEF0F8] text-[#374151] border border-[#E2E6F3]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
          </svg>
          Groups
        </button>
      </div>

      {/* CHAT LIST */}
      <div
        className="flex-1 overflow-y-auto bg-white pb-24"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {chats.map((chat, index) => (
          <div key={index} className="chat-row flex items-center px-4 py-3">

            {chat.isGroup ? (
              <div className="w-12 h-12 mr-4 relative flex-shrink-0">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Group"
                  className="w-8 h-8 rounded-full absolute top-0 left-0 border-2 border-white shadow-sm"
                />
                <img
                  src="https://i.pravatar.cc/150?img=13"
                  alt="Group"
                  className="w-8 h-8 rounded-full absolute bottom-0 right-0 border-2 border-white shadow-sm"
                />
              </div>
            ) : (
              <img
                src={chat.img}
                alt={chat.name}
                className="w-[46px] h-[46px] rounded-full object-cover mr-4 flex-shrink-0"
              />
            )}

            <div className="flex-1 border-b border-gray-100 pb-3 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <h3 className="font-semibold text-[#0D1017] text-[15px] truncate">
                  {chat.name}
                </h3>
                <span className="text-[11px] text-gray-500 flex-shrink-0 ml-2">
                  {chat.time}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-[13px] text-gray-500 truncate pr-2">
                  {chat.msg}
                </p>

                {chat.unread > 0 ? (
                  <span className="bg-[#00D2BB] text-white text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0">
                    {chat.unread}
                  </span>
                ) : chat.isRead ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00D2BB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                    <path d="M18 6L7 17l-5-5"></path>
                    <path d="M22 6L11 17"></path>
                  </svg>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="absolute bottom-0 left-0 right-0 z-20 select-none">

        {/* CENTER TELEGRAM BUTTON */}
        <div className="bottom-nav-fab">
          <button
            type="button"
            onClick={() => setActiveNav('new')}
            className="fab-btn w-14 h-14 rounded-full bg-[#5B46F6] flex items-center justify-center text-[#5B46F6] shadow-md outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
            >
              <title>sharp-telegram</title>
              <circle cx="12" cy="12" r="10" fill="white" />
              <path
                fill="currentColor"
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19c-.14.75-.42 1-.68 1.03c-.58.05-1.02-.38-1.58-.75c-.88-.58-1.38-.94-2.23-1.5c-.99-.65-.35-1.01.22-1.59c.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02c-.09.02-1.49.95-4.22 2.79c-.4.27-.76.41-1.08.4c-.36-.01-1.04-.2-1.55-.37c-.63-.2-1.12-.31-1.08-.66c.02-.18.27-.36.74-.55c2.92-1.27 4.86-2.11 5.83-2.51c2.78-1.16 3.35-1.36 3.73-1.36c.08 0 .27.02.39.12c.1.08.13.19.14.27c-.01.06.01.24 0 .38"
              />
            </svg>
          </button>
        </div>

        {/* WHITE NAVIGATION BACKGROUND WITH U-SHAPED CUTOUT */}
        <div className="bottom-nav-surface w-full h-[68px] flex items-center justify-between px-2">

          {/* 1. CHATS */}
          <button
            type="button"
            onClick={() => setActiveNav('chats')}
            className={`flex flex-col items-center justify-center w-[20%] h-full pt-1 outline-none ${
              activeNav === 'chats'
                ? 'nav-btn-active text-[#5B46F6]'
                : 'nav-btn-inactive text-[#6B7280]'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3.5C7.03 3.5 3 7.19 3 11.74C3 13.79 3.81 15.66 5.15 17.1C5.34 17.31 5.42 17.6 5.36 17.88L4.78 20.55C4.68 21.02 5.14 21.41 5.58 21.22L8.49 19.95C8.72 19.85 8.98 19.84 9.22 19.91C10.1 20.17 11.03 20.31 12 20.31C16.97 20.31 21 16.62 21 12.07C21 7.19 16.97 3.5 12 3.5Z"
                fill={activeNav === 'chats' ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={activeNav === 'chats' ? '1.6' : '2'}
                strokeLinejoin="round"
              />
              <line
                x1="8.5"
                y1="10.2"
                x2="15.5"
                y2="10.2"
                stroke={activeNav === 'chats' ? 'white' : 'currentColor'}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <line
                x1="8.5"
                y1="13.8"
                x2="13.2"
                y2="13.8"
                stroke={activeNav === 'chats' ? 'white' : 'currentColor'}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>

            <span className={`text-[10.5px] mt-1 tracking-tight ${activeNav === 'chats' ? 'font-bold' : 'font-medium'}`}>
              Chats
            </span>
          </button>

          {/* 2. UPDATES */}
          <button
            type="button"
            onClick={() => setActiveNav('updates')}
            className={`flex flex-col items-center justify-center w-[20%] h-full pt-1 outline-none ${
              activeNav === 'updates'
                ? 'nav-btn-active text-[#5B46F6]'
                : 'nav-btn-inactive text-[#6B7280]'
            }`}
          >
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={activeNav === 'updates' ? '2.3' : '1.9'} strokeLinecap="round">
              <path d="M12 2.5a9.5 9.5 0 0 1 8.5 5.2" />
              <path d="M21.3 11a9.5 9.5 0 0 1-5.8 9.8" />
              <path d="M12 21.5a9.5 9.5 0 0 1-8.5-5.2" />
              <path d="M2.7 13a9.5 9.5 0 0 1 5.8-9.8" />
              <circle
                cx="12"
                cy="12"
                r="5.5"
                fill={activeNav === 'updates' ? 'currentColor' : 'none'}
                fillOpacity={activeNav === 'updates' ? '0.18' : '0'}
              />
            </svg>

            <span className={`text-[10.5px] mt-1 tracking-tight ${activeNav === 'updates' ? 'font-bold' : 'font-medium'}`}>
              Updates
            </span>
          </button>

          {/* CENTER SPACER */}
          <div className="w-[20%] h-full"></div>

          {/* 3. COMMUNITIES */}
          <button
            type="button"
            onClick={() => setActiveNav('communities')}
            className={`flex flex-col items-center justify-center w-[20%] h-full pt-1 outline-none ${
              activeNav === 'communities'
                ? 'nav-btn-active text-[#5B46F6]'
                : 'nav-btn-inactive text-[#6B7280]'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={activeNav === 'communities' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="7.5" r="2.8" />
              <path d="M7.5 18.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" />
              <circle cx="6.2" cy="9.5" r="2" />
              <path d="M2.8 18.5c0-1.8 1.3-3.2 3.1-3.4" />
              <circle cx="17.8" cy="9.5" r="2" />
              <path d="M21.2 18.5c0-1.8-1.3-3.2-3.1-3.4" />
            </svg>

            <span className={`text-[10.5px] mt-1 tracking-tight ${activeNav === 'communities' ? 'font-bold' : 'font-medium'}`}>
              Communities
            </span>
          </button>

          {/* 4. CALLS */}
          <button
            type="button"
            onClick={() => setActiveNav('calls')}
            className={`flex flex-col items-center justify-center w-[20%] h-full pt-1 outline-none ${
              activeNav === 'calls'
                ? 'nav-btn-active text-[#5B46F6]'
                : 'nav-btn-inactive text-[#6B7280]'
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill={activeNav === 'calls' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>

            <span className={`text-[10.5px] mt-1 tracking-tight ${activeNav === 'calls' ? 'font-bold' : 'font-medium'}`}>
              Calls
            </span>
          </button>

        </div>
      </div>

    </div>
  );
}
