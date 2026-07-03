
import React from 'react';
import { Button, Avatar } from 'antd';
import {
LayoutDashboard, Search, Calendar, MessageSquare,
User, Heart, Star, CreditCard, Bell, Settings, Gift, ChevronDown, X
} from 'lucide-react';
import { Link } from 'react-router-dom';


const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
const menuItems = [
{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard,href: "/student/dashboard" },
{ id: 'find-tutor', label: 'Find a Tutor', icon: Search, active: true,href: "/student/dashboard/find-tutors" },
{ id: 'bookings', label: 'My Bookings', icon: Calendar,href: "/student/dashboard/my-bookings" },
{ id: 'profile', label: 'My Profile', icon: User,href: "/student/dashboard/my-profile" },
{ id: 'settings', label: 'Settings', icon: Settings,href: "/student/dashboard/settings" },
];

return (
<>

{mobileMenuOpen && (
<div
className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
onClick={() => setMobileMenuOpen(false)}
/>
)}

  <aside className={`
    fixed inset-y-0 left-0 w-[260px] bg-white border-r border-[#E2E8F0] p-6 z-50 flex flex-col justify-between
    transition-transform duration-300 lg:translate-x-0 lg:sticky lg:h-screen
    ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
  `}>
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
            T
          </div>
          <h2 className="font-bold text-slate-900 text-lg tracking-tight">TutorConnect</h2>
        </div>
        <button className="lg:hidden text-slate-400" onClick={() => setMobileMenuOpen(false)}>
          <X size={20} />
        </button>
      </div>

      <nav className="space-y-1.5 pt-4">
        {menuItems.map((item) => {
          const IconComp = item.icon;
          return (
           <Link to={item.href}>
              <button
              key={item.id}
              className={`w-full flex items-center justify-between px-4.5 py-3 rounded-xl text-[14px] font-semibold transition-all ${
                item.active 
                  ? 'bg-indigo-50 text-indigo-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <IconComp size={18} />
                <span>{item.label}</span>
              </div>
              
            </button>
           </Link>
          );
        })}
      </nav>
    </div>

    
  </aside>
</>


);
};

export default Sidebar;