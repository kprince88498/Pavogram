import React from 'react';

export default function ChatListPage() {
  const stories = [
    { name: "In meeting", img: "https://i.pravatar.cc/150?img=1", status: "In meeting" },
    { name: "Active", img: "https://i.pravatar.cc/150?img=2", status: "Active" },
    { name: "Travel", img: "https://i.pravatar.cc/150?img=3", status: "Travel" },
    { name: "Coding", img: "https://i.pravatar.cc/150?img=4", status: "Coding" },
    { name: "Focus", img: "https://i.pravatar.cc/150?img=5", status: "Focus" },
  ];

  const chats = [
    { name: "Anya Sharma", msg: "Aapne meeting schedule dekh liya?", time: "10:24 AM", unread: 2, img: "https://i.pravatar.cc/150?img=9" },
    { name: "Rahul Verma", msg: "Draft: Project details are ready", time: "09:45 AM", unread: 0, img: "https://i.pravatar.cc/150?img=11" },
    { name: "Pavogram Dev Team", msg: "Amit: Push the new build today", time: "09:12 AM", unread: 5, img: "https://i.pravatar.cc/150?img=12" },
    { name: "Vikram Singh", msg: "Audio message (0:14)", time: "08:30 AM", unread: 0, img: "https://i.pravatar.cc/150?img=14" },
    { name: "Neha Kapoor", msg: "See you at 7 PM! ✨", time: "08:15 AM", unread: 0, img: "https://i.pravatar.cc/150?img=16" },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      
      {/* 1. HEADER */}
      <header className="flex items-center justify-between p-4 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2">
          {/* LOGO FIX: added object-contain and fixed width/height */}
          <img src="/pavogram-logo.png" alt="Pavogram Logo" className="w-8 h-8 rounded-lg object-contain" />
          <h1 className="text-xl font-bold text-pavogram-navy">Pavogram</h1>
        </div>
        <div className="flex gap-4 text-gray-500 text-xl">
          <button className="hover:text-pavogram-royal">🔄</button>
          <button className="hover:text-pavogram-royal">📷</button>
          <button className="hover:text-pavogram-royal">⋮</button>
        </div>
      </header>

      {/* 2. AI SEARCH BAR */}
      <div className="px-4 pb-2">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 text-sm text-gray-500">
          <span className="mr-2 text-pavogram-mint">✨</span>
          <input 
            type="text" 
            placeholder="Ask Pavogram AI or search chats..." 
            className="bg-transparent outline-none w-full text-pavogram-navy"
          />
        </div>
      </div>

      {/* 3. STORIES / STATUS */}
      <div className="flex gap-4 overflow-x-auto px-4 py-2">
        {stories.map((story, index) => (
          <div key={index} className="flex flex-col items-center flex-shrink-0 cursor-pointer">
            <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-pavogram-royal to-pavogram-mint">
              <img src={story.img} alt={story.name} className="w-14 h-14 rounded-full border-2 border-white object-cover" />
              <div className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <span className="text-[10px] font-medium text-gray-600 mt-1">{story.status}</span>
          </div>
        ))}
      </div>

      {/* 4. TABS */}
      <div className="flex gap-2 px-4 py-2 border-b border-gray-100 overflow-x-auto text-xs font-semibold text-gray-500">
        <button className="bg-pavogram-royal text-white px-4 py-1.5 rounded-full flex items-center gap-1 whitespace-nowrap">📩 All</button>
        <button className="bg-gray-100 px-4 py-1.5 rounded-full whitespace-nowrap">Unread</button>
        <button className="bg-gray-100 px-4 py-1.5 rounded-full whitespace-nowrap">⭐ Favorites</button>
        <button className="bg-gray-100 px-4 py-1.5 rounded-full whitespace-nowrap">👥 Groups</button>
      </div>

      {/* 5. CHAT LIST */}
      <div className="flex-1 overflow-y-auto pb-20">
        {chats.map((chat, index) => (
          <div key={index} className="flex items-center p-4 hover:bg-gray-50 cursor-pointer">
            <img src={chat.img} alt={chat.name} className="w-12 h-12 rounded-full object-cover mr-4 flex-shrink-0" />
            <div className="flex-1 border-b border-gray-100 pb-3 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold text-pavogram-navy text-sm truncate">{chat.name}</h3>
                <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500 truncate">{chat.msg}</p>
                {chat.unread > 0 && (
                  <span className="bg-pavogram-mint text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-2 flex-shrink-0">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 6. FLOATING ACTION BUTTON (New Chat) */}
      <button className="absolute bottom-20 right-4 bg-pavogram-royal text-white p-4 rounded-full shadow-lg shadow-pavogram-royal/40 hover:bg-pavogram-deep transition-all z-20">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
        </svg>
      </button>

      {/* 7. BOTTOM NAVIGATION */}
      <nav className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-around items-center py-3 px-2 z-10">
        <button className="flex flex-col items-center text-pavogram-royal">
          <span className="text-xl">💬</span>
          <span className="text-[10px] font-bold mt-1">Chats</span>
        </button>
        <button className="flex flex-col items-center text-gray-400 hover:text-pavogram-royal transition-colors">
          <span className="text-xl">⭕</span>
          <span className="text-[10px] mt-1">Updates</span>
        </button>
        <button className="flex flex-col items-center text-gray-400 hover:text-pavogram-royal transition-colors">
          <span className="text-xl">👥</span>
          <span className="text-[10px] mt-1">Communities</span>
        </button>
        <button className="flex flex-col items-center text-gray-400 hover:text-pavogram-royal transition-colors">
          <span className="text-xl">📞</span>
          <span className="text-[10px] mt-1">Calls</span>
        </button>
      </nav>
    </div>
  );
}