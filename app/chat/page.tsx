'use client';

import React from 'react';
import Link from 'next/link';

export default function ChatRoomPage() {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#F4F5F9] relative font-sans overflow-hidden">
      
      {/* 1. HEADER */}
      <header className="flex items-center justify-between px-3 py-2.5 bg-white shadow-sm z-10 sticky top-0">
        <div className="flex items-center gap-2">
          {/* Back Button */}
          <Link href="/" className="p-1 -ml-1 text-gray-600 hover:text-gray-900 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </Link>
          
          <img src="https://i.pravatar.cc/150?img=9" alt="Anya Sharma" className="w-9 h-9 rounded-full object-cover ml-1" />
          
          <div className="flex flex-col">
            <h2 className="text-[15px] font-bold text-[#0D1017] leading-tight">Anya Sharma</h2>
            <span className="text-[10px] font-medium text-[#00D2BB]">Encrypted & instant</span>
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
      {/* Note: Yahan background mein halka sa pattern ya map jaisa texture hai mockup mein, filhal humne clean bg rakha hai */}
      <div className="flex-1 overflow-y-auto p-4 pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        
        {/* Date / System Message (Optional) */}
        <div className="flex justify-center mb-4">
          <span className="bg-white/80 text-gray-500 text-[10px] px-3 py-1 rounded-full shadow-sm">Today</span>
        </div>

        {/* Received Message 1 (Left) */}
        <div className="flex flex-col items-start mb-3">
          <div className="bg-white text-[#0D1017] px-3.5 py-2.5 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] text-[13px] leading-relaxed relative">
            Hi, Pavogram ka naya design kaisa lag raha hai?
            <div className="text-[9px] text-gray-400 text-right mt-1 ml-4">10:20 AM</div>
          </div>
        </div>

        {/* Sent Message 1 (Right) */}
        <div className="flex flex-col items-end mb-3">
          <div className="bg-[#5B46F6] text-white px-3.5 py-2.5 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] text-[13px] leading-relaxed relative">
            Bahut badhiya! Pure white background aur brand colors ekdum clean lag rahe hain.
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-blue-200">10:21 AM</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M18 6L7 17l-5-5"></path><path d="M22 6L11 17"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Received Voice Note (Left) */}
        <div className="flex flex-col items-start mb-3">
          <div className="bg-white text-[#0D1017] p-2.5 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] flex items-center gap-3">
            <button className="w-8 h-8 bg-[#F4F5F9] rounded-full flex items-center justify-center text-[#5B46F6]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <div className="flex items-center gap-0.5 h-6">
              {/* Fake Waveform */}
              <div className="w-1 h-2 bg-[#5B46F6] rounded-full opacity-50"></div>
              <div className="w-1 h-4 bg-[#5B46F6] rounded-full"></div>
              <div className="w-1 h-3 bg-[#5B46F6] rounded-full opacity-80"></div>
              <div className="w-1 h-6 bg-[#5B46F6] rounded-full"></div>
              <div className="w-1 h-2 bg-[#5B46F6] rounded-full opacity-60"></div>
              <div className="w-1 h-4 bg-[#5B46F6] rounded-full"></div>
              <div className="w-1 h-5 bg-[#5B46F6] rounded-full opacity-90"></div>
              <div className="w-1 h-3 bg-[#5B46F6] rounded-full opacity-40"></div>
            </div>
            <div className="text-[9px] text-gray-400 mt-4 ml-1">10:22 AM</div>
          </div>
        </div>

        {/* Received File Attachment (Left) */}
        <div className="flex flex-col items-start mb-3">
          <div className="bg-white text-[#0D1017] p-2.5 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-500">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <div>
              <p className="text-[13px] font-semibold truncate">Project Schedule.pdf</p>
              <p className="text-[10px] text-gray-400">1.2 MB • PDF</p>
            </div>
            <div className="text-[9px] text-gray-400 self-end mb-1 ml-2">10:22 AM</div>
          </div>
        </div>

        {/* Received Message 2 (Left) */}
        <div className="flex flex-col items-start mb-3">
          <div className="bg-white text-[#0D1017] px-3.5 py-2.5 rounded-2xl rounded-tl-sm shadow-sm max-w-[85%] text-[13px] leading-relaxed relative">
            Haan, WhatsApp jaisa familiar hai par indigo-mint theme se fresh look hai.
            <div className="text-[9px] text-gray-400 text-right mt-1 ml-4">10:22 AM</div>
          </div>
        </div>

        {/* Sent Message 2 (Right) */}
        <div className="flex flex-col items-end mb-3">
          <div className="bg-[#5B46F6] text-white px-3.5 py-2.5 rounded-2xl rounded-tr-sm shadow-sm max-w-[85%] text-[13px] leading-relaxed relative">
            Exactly! Sending the final UI now.
            <div className="flex items-center justify-end gap-1 mt-1">
              <span className="text-[9px] text-blue-200">10:23 AM</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M18 6L7 17l-5-5"></path><path d="M22 6L11 17"></path>
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* 3. INPUT AREA */}
      <div className="bg-white p-2.5 border-t border-gray-100 z-20 pb-4">
        <div className="flex items-center gap-2">
          {/* Input Field */}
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

          {/* Send Button */}
          <button className="w-11 h-11 bg-[#5B46F6] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#4a37d8] transition-colors flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 -ml-0.5">
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  );
}