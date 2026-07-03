import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Calendar, 
  MessageSquare, 
  User, 
  Heart, 
  Star, 
  CreditCard, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronDown, 
  SlidersHorizontal, 
  MoreVertical, 
  BookOpen, 
  Clock, 
  DollarSign, 
  Globe, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

// Interfaces for clean typing
interface Booking {
  id: string;
  bookingId: string;
  tutorName: string;
  tutorTitle: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  subject: string;
  slot: string;
  slotTime: string;
  hourlyRate: number;
  language: string;
  bookedDate: string;
  status: 'approved' | 'pending' | 'cancelled';
}

export default function MyBookings() {
  // Sidebar and Top Nav States
  const [activeMenu, setActiveMenu] = useState<string>('My Bookings');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Grid / List Filter & Sort States
  const [listSearch, setListSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('Most Recent');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Core Bookings Data corresponding to "ChatGPT Image Jul 2, 2026, 01_32_55 PM.png"
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: '1',
      bookingId: 'BK-250512-001',
      tutorName: 'Priya Sharma',
      tutorTitle: 'Mathematics Tutor',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      rating: 4.9,
      reviewsCount: 120,
      subject: 'Mathematics',
      slot: 'Evening',
      slotTime: '6:00 PM - 8:00 PM',
      hourlyRate: 500,
      language: 'English, Hindi',
      bookedDate: '12 May 2025',
      status: 'approved'
    },
    {
      id: '2',
      bookingId: 'BK-250510-002',
      tutorName: 'Rahul Verma',
      tutorTitle: 'Physics Tutor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      rating: 4.8,
      reviewsCount: 98,
      subject: 'Physics',
      slot: 'Morning',
      slotTime: '8:00 AM - 10:00 AM',
      hourlyRate: 550,
      language: 'English, Hindi',
      bookedDate: '10 May 2025',
      status: 'pending'
    },
    {
      id: '3',
      bookingId: 'BK-250508-003',
      tutorName: 'Ananya Patel',
      tutorTitle: 'Chemistry Tutor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      rating: 4.7,
      reviewsCount: 86,
      subject: 'Chemistry',
      slot: 'Afternoon',
      slotTime: '2:00 PM - 4:00 PM',
      hourlyRate: 450,
      language: 'English, Gujarati',
      bookedDate: '08 May 2025',
      status: 'cancelled'
    },
    {
      id: '4',
      bookingId: 'BK-250505-004',
      tutorName: 'Vikram Singh',
      tutorTitle: 'Computer Science Tutor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      rating: 4.9,
      reviewsCount: 150,
      subject: 'Computer Science',
      slot: 'Night',
      slotTime: '8:00 PM - 10:00 PM',
      hourlyRate: 600,
      language: 'English, Hindi',
      bookedDate: '05 May 2025',
      status: 'approved'
    }
  ]);

  const filteredAndSortedBookings = useMemo(() => {
    let result = [...bookings];

    // Search filter
    if (listSearch.trim() !== '') {
      result = result.filter(b => 
        b.tutorName.toLowerCase().includes(listSearch.toLowerCase()) ||
        b.subject.toLowerCase().includes(listSearch.toLowerCase())
      );
    }

    // Status Filter
    if (statusFilter !== 'All') {
      result = result.filter(b => b.status === statusFilter.toLowerCase());
    }

    // Sorting Logic
    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.hourlyRate - b.hourlyRate);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.hourlyRate - a.hourlyRate);
    } else if (sortBy === 'Tutor Rating') {
      result.sort((a, b) => b.rating - a.rating);
    } // 'Most Recent' remains default array order as listed on mock data.

    return result;
  }, [bookings, listSearch, statusFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      
      {/* ================= 1. SIDEBAR (Tuition/TutorConnect Branding) ================= */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col justify-between shrink-0 hidden lg:flex">
        <div className="p-6">
          {/* Main Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-150">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-800 tracking-tight">TutorConnect</h1>
              <span className="text-xs text-indigo-600 font-bold uppercase tracking-wider">Student Hub</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {[
              { label: 'Dashboard', icon: LayoutDashboard },
              { label: 'Find a Tutor', icon: Search },
              { label: 'My Bookings', icon: Calendar },
              { label: 'Messages', icon: MessageSquare, badge: 3 },
              { label: 'My Profile', icon: User },
              { label: 'Wishlist', icon: Heart },
              { label: 'Reviews', icon: Star },
              { label: 'Payments', icon: CreditCard },
              { label: 'Notifications', icon: Bell },
              { label: 'Settings', icon: Settings }
            ].map((menu) => (
              <button
                key={menu.label}
                onClick={() => setActiveMenu(menu.label)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeMenu === menu.label
                    ? 'bg-indigo-50/80 text-indigo-600'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <menu.icon className="w-5 h-5" />
                  <span>{menu.label}</span>
                </div>
                {menu.badge && (
                  <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                    {menu.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer Info & Promo Box */}
        <div className="p-4 border-t border-slate-50 space-y-4">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-4 rounded-2xl relative overflow-hidden">
            <div className="space-y-1.5 z-10 relative">
              <h4 className="text-sm font-extrabold text-slate-800">Refer & Earn</h4>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                Invite your friends and earn exciting rewards!
              </p>
              <button className="bg-indigo-600 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all">
                Refer Now
              </button>
            </div>
            <div className="absolute -right-3 -bottom-3 w-16 h-16 opacity-30">
              <Sparkles className="w-full h-full text-indigo-600" />
            </div>
          </div>

          <div className="flex items-center gap-3 pl-2 cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" 
              alt="Sakshi" 
              className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">Sakshi Shinde</p>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Student</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 ml-auto" />
          </div>
        </div>
      </aside>

      {/* ================= 2. RIGHT WORKSPACE ================= */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP NAVBAR HEADER */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex-1 max-w-md relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search for a subject or tutor..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 transition-all"
            />
          </div>

          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
              <MessageSquare className="w-5.5 h-5.5" />
            </button>
            
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
              <Bell className="w-5.5 h-5.5" />
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white rounded-full text-[9px] font-extrabold flex items-center justify-center border-2 border-white">
                3
              </span>
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" 
                alt="Sakshi" 
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-50"
              />
              <span className="text-sm font-bold text-slate-800 hidden sm:inline">Sakshi</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        {/* MY BOOKINGS CONTENT WINDOW */}
        <div className="p-8 max-w-6xl w-full mx-auto space-y-6">
          
          {/* PAGE HERO BANNER WITH ILLUSTRATION */}
          <section className="bg-gradient-to-r from-[#EFF6FF] via-white to-white border border-blue-50 rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
            <div className="space-y-2 z-10 text-center md:text-left">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                My Bookings
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold max-w-lg">
                Track and manage all your tutor booking requests.
              </p>
            </div>
            
            {/* Downloaded Illustration placeholder mapped to '/images/calender.png' as requested */}
            <div className="relative shrink-0 z-10 w-44 h-28 md:w-52 md:h-32 flex items-center justify-center">
              <img 
                src="/images/calender.png" 
                alt="My Bookings Calendar Illustration" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback vector in case the local image path is not yet built on physical machine
                  e.currentTarget.style.display = 'none';
                  const svgParent = e.currentTarget.parentElement;
                  if (svgParent) {
                    const fallbackSvg = document.createElement('div');
                    fallbackSvg.innerHTML = `
                      <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="20" y="20" width="100" height="90" rx="8" fill="#ECEFFA" stroke="#4F46E5" stroke-width="3"/>
                        <rect x="20" y="20" width="100" height="24" rx="8" fill="#4F46E5"/>
                        <circle cx="45" cy="60" r="4" fill="#6366F1"/>
                        <circle cx="70" cy="60" r="4" fill="#6366F1"/>
                        <circle cx="95" cy="60" r="4" fill="#6366F1"/>
                        <circle cx="45" cy="85" r="4" fill="#6366F1"/>
                        <circle cx="70" cy="85" r="4" fill="#6366F1"/>
                        <circle cx="95" cy="85" r="4" fill="#E2E8F0"/>
                        <circle cx="110" cy="70" r="32" fill="white" stroke="#6366F1" stroke-width="3"/>
                        <path d="M110 50V70L125 78" stroke="#312E81" stroke-width="3" stroke-linecap="round"/>
                      </svg>
                    `;
                    svgParent.appendChild(fallbackSvg);
                  }
                }}
              />
            </div>
            
            <div className="absolute top-0 right-0 w-60 h-60 bg-blue-100/20 rounded-full blur-3xl -z-0"></div>
          </section>

          {/* FILTERS & SEARCH BAR ROW */}
          <div className="flex flex-col md:flex-row justify-between gap-4 items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            
            {/* Input search bar on left */}
            <div className="w-full md:max-w-md relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search by tutor name or subject..." 
                value={listSearch}
                onChange={(e) => setListSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 font-semibold"
              />
            </div>

            {/* Filter controls on right */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex items-center gap-1.5 border border-slate-200 rounded-xl px-3 py-2 cursor-pointer bg-white">
                <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent border-none text-xs font-bold text-slate-600 focus:outline-none cursor-pointer"
                >
                  <option value="All">All Bookings</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 border border-slate-200 rounded-xl px-3 py-2 bg-white">
                <span className="text-xs text-slate-400 font-semibold">Sort by:</span>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="Most Recent">Most Recent</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Tutor Rating">Tutor Rating</option>
                </select>
              </div>
            </div>

          </div>

          {/* BOOKINGS MAIN LIST */}
          <section className="space-y-4">
            {filteredAndSortedBookings.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm">
                <p className="text-slate-400 font-semibold text-sm">No bookings found matching your search criteria.</p>
              </div>
            ) : (
              filteredAndSortedBookings.map((b) => {
                const isApproved = b.status === 'approved';
                const isPending = b.status === 'pending';
                const isCancelled = b.status === 'cancelled';

                return (
                  <div 
                    key={b.id} 
                    className="bg-white border border-slate-100 p-5 rounded-2xl flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 hover:shadow-md hover:border-slate-200 transition-all shadow-sm"
                  >
                    
                    {/* LEFT BLOCK: Tutor Avatar, Name, Title, and Stars */}
                    <div className="flex items-center gap-4 min-w-[240px]">
                      <img 
                        src={b.avatar} 
                        alt={b.tutorName} 
                        className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100 shadow-sm"
                      />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <p className="font-extrabold text-slate-800 text-base">{b.tutorName}</p>
                          <span className="w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold">✓</span>
                        </div>
                        <p className="text-xs text-slate-400 font-bold">{b.tutorTitle}</p>
                        <div className="flex items-center gap-1 text-amber-400 pt-0.5">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="text-xs font-bold text-slate-700">{b.rating}</span>
                          <span className="text-xs text-slate-400 font-semibold">({b.reviewsCount} reviews)</span>
                        </div>
                      </div>
                    </div>

                    {/* INTERACTIVE COLUMN 1: Subject */}
                    <div className="flex items-center gap-3.5 bg-slate-50/50 border border-slate-100 p-3 rounded-2xl min-w-[160px]">
                      <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Subject</span>
                        <span className="text-sm font-extrabold text-slate-800">{b.subject}</span>
                      </div>
                    </div>

                    {/* INTERACTIVE COLUMN 2: Slot Details */}
                    <div className="flex items-center gap-3.5 bg-slate-50/50 border border-slate-100 p-3 rounded-2xl min-w-[190px]">
                      <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Slot</span>
                        <span className="text-sm font-extrabold text-slate-800 block leading-tight">{b.slot}</span>
                        <span className="text-[10px] text-slate-500 font-medium block">{b.slotTime}</span>
                      </div>
                    </div>

                    {/* INTERACTIVE COLUMN 3: Hourly Rate */}
                    <div className="flex items-center gap-3.5 bg-slate-50/50 border border-slate-100 p-3 rounded-2xl min-w-[140px]">
                      <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Rate</span>
                        <span className="text-sm font-extrabold text-slate-800 block">₹{b.hourlyRate} / hr</span>
                      </div>
                    </div>

                    {/* INTERACTIVE COLUMN 4: Language */}
                    <div className="flex items-center gap-3.5 bg-slate-50/50 border border-slate-100 p-3 rounded-2xl min-w-[150px]">
                      <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Language</span>
                        <span className="text-xs font-bold text-slate-800 block truncate max-w-[100px]">{b.language}</span>
                      </div>
                    </div>

                    {/* RIGHT BLOCK: Status Badge, Booking ID and Quick Actions */}
                    <div className="self-stretch xl:self-auto flex flex-row xl:flex-col justify-between items-end xl:items-end gap-3 min-w-[140px] border-t xl:border-t-0 pt-4 xl:pt-0 border-slate-100">
                      
                      <div className="text-left xl:text-right space-y-1">
                        {isApproved && (
                          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-100 tracking-wider uppercase block w-fit ml-auto">
                            Approved
                          </span>
                        )}
                        {isPending && (
                          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-500 border border-amber-100 tracking-wider uppercase block w-fit ml-auto">
                            Pending
                          </span>
                        )}
                        {isCancelled && (
                          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-rose-50 text-rose-500 border border-rose-100 tracking-wider uppercase block w-fit ml-auto">
                            Cancelled
                          </span>
                        )}
                        
                        <span className="text-[10px] text-slate-400 font-bold block">
                          Booking ID: <span className="text-slate-600 font-extrabold">{b.bookingId}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button className="px-4 py-1.5 border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50/30 rounded-xl text-xs font-bold transition-all">
                          View Tutor
                        </button>
                        <button className="p-1.5 border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })
            )}
          </section>

          {/* LOWER PAGINATION COMPONENT */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400 font-bold">
              Showing <span className="text-slate-600">1 to {filteredAndSortedBookings.length}</span> of <span className="text-slate-600">12</span> bookings
            </p>

            <div className="flex items-center gap-2">
              <button className="p-2 border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-all disabled:opacity-40" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <button className="w-8 h-8 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-md shadow-indigo-100">
                1
              </button>
              
              <button className="w-8 h-8 rounded-xl text-xs font-extrabold text-slate-500 hover:bg-slate-50">
                2
              </button>

              <button className="w-8 h-8 rounded-xl text-xs font-extrabold text-slate-500 hover:bg-slate-50">
                3
              </button>

              <button className="p-2 border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </main>

    </div>
  );
}
