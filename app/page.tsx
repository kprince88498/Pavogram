import React from 'react';

export default function ChatListPage() {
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
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#F8F9FA] relative font-sans overflow-hidden">
      
      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#F8F9FA] sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img src="/pavogram-logo.png" alt="Logo" className="w-7 h-7 rounded-lg object-contain" />
          <h1 className="text-[20px] font-bold text-[#0D1017] tracking-tight">Pavogram</h1>
        </div>
        
        <div className="flex items-center gap-5 text-[#0D1017]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path>
          </svg>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle>
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2.5"></circle><circle cx="12" cy="12" r="2.5"></circle><circle cx="12" cy="19" r="2.5"></circle>
          </svg>
        </div>
      </header>

      {/* STORIES */}
      <div 
        className="flex gap-4 overflow-x-auto px-4 py-1 pb-3"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {stories.map((story, index) => (
          <div key={index} className="flex flex-col items-center flex-shrink-0 cursor-pointer">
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
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#00D2BB" fillOpacity="0.2"/>
          </svg>
          <input type="text" placeholder="Ask Pavogram AI or search chats..." className="bg-transparent outline-none w-full text-[#0D1017]" />
        </div>
      </div>

      {/* TABS */}
      <div 
        className="flex gap-2 px-4 py-2 overflow-x-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <button className="bg-[#5B46F6] text-white px-3.5 py-1.5 rounded-full text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          All
        </button>
        <button className="bg-white border border-gray-200 text-gray-600 px-3.5 py-1.5 rounded-full text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H5V5h14v10z"/></svg>
          Unread
        </button>
        <button className="bg-white border border-gray-200 text-gray-600 px-3.5 py-1.5 rounded-full text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          Favorites
        </button>
        <button className="bg-white border border-gray-200 text-gray-600 px-3.5 py-1.5 rounded-full text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          Groups
        </button>
      </div>

      {/* CHAT LIST */}
      <div 
        className="flex-1 overflow-y-auto bg-white pb-24"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {chats.map((chat, index) => (
          <div key={index} className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer">
            
            {chat.isGroup ? (
              <div className="w-12 h-12 mr-4 relative flex-shrink-0">
                <img src="https://i.pravatar.cc/150?img=12" alt="Group" className="w-8 h-8 rounded-full absolute top-0 left-0 border-2 border-white shadow-sm" />
                <img src="https://i.pravatar.cc/150?img=13" alt="Group" className="w-8 h-8 rounded-full absolute bottom-0 right-0 border-2 border-white shadow-sm" />
              </div>
            ) : (
              <img src={chat.img} alt={chat.name} className="w-[46px] h-[46px] rounded-full object-cover mr-4 flex-shrink-0" />
            )}

            <div className="flex-1 border-b border-gray-100 pb-3 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <h3 className="font-semibold text-[#0D1017] text-[15px] truncate">{chat.name}</h3>
                <span className="text-[11px] text-gray-500 flex-shrink-0 ml-2">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-[13px] text-gray-500 truncate pr-2">{chat.msg}</p>
                
                {chat.unread > 0 ? (
                  <span className="bg-[#00D2BB] text-white text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0">
                    {chat.unread}
                  </span>
                ) : chat.isRead ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00D2BB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                    <path d="M18 6L7 17l-5-5"></path><path d="M22 6L11 17"></path>
                  </svg>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🚀 EXACT MOCKUP BOTTOM NAVIGATION 🚀 */}
      <div className="absolute bottom-0 w-full z-20">
        <div className="relative w-full h-[75px] bg-white flex justify-between items-center px-2 rounded-t-3xl shadow-[0_-5px_15px_rgba(0,0,0,0.03)]">
          
          {/* Chats */}
          <button className="flex flex-col items-center justify-center w-[20%] text-[#5B46F6]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
            <span className="text-[10px] font-bold mt-1">Chats</span>
          </button>

          {/* Updates */}
          <button className="flex flex-col items-center justify-center w-[20%] text-gray-500 hover:text-[#5B46F6] transition-colors">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 16 16 12 12 8"></polyline>
              <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
            <span className="text-[10px] font-medium mt-1">Updates</span>
          </button>

          {/* Center Space for FAB */}
          <div className="w-[20%]"></div>

          {/* Communities */}
          <button className="flex flex-col items-center justify-center w-[20%] text-gray-500 hover:text-[#5B46F6] transition-colors">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span className="text-[10px] font-medium mt-1">Communities</span>
          </button>

          {/* Calls */}
          <button className="flex flex-col items-center justify-center w-[20%] text-gray-500 hover:text-[#5B46F6] transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span className="text-[10px] font-medium mt-1">Calls</span>
          </button>

          {/* 🚀 The Exact Curved Cutout & FAB (Floating Paper Plane) 🚀 */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-30">
            {/* White Cutout Background */}
            <div className="bg-white rounded-full p-[6px] shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
              {/* Purple Floating Button */}
              <button className="bg-[#5B46F6] text-white p-3.5 rounded-full shadow-[0_4px_12px_rgba(91,70,246,0.4)] hover:bg-[#4a37d8] transition-all flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 ml-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}