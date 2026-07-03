import React from 'react';
import { Badge, Avatar, Dropdown } from 'antd';
import { Bell, ChevronDown } from 'lucide-react';

const StudentHeader = () => {
  return (
    <header className="sticky top-0 z-10 bg-white/80 border-b border-slate-400 px-4 md:px-8 py-4 flex justify-end items-center gap-6">
      {/* Notification Bell */}
      
      

      {/* Profile Dropdown */}
      <Dropdown menu={{ items: [{ key: '1', label: 'Profile' }, { key: '2', label: 'Logout' }] }} trigger={['click']}>
        <div className="flex items-center gap-3 cursor-pointer select-none">
          <Avatar src="/images/user.png" size={40} className="border border-gray-300! shadow-amber-600" />
          <div className="hidden sm:block text-left">
            <h4 className=" font-bold text-slate-800 leading-tight">Prashant Patil</h4>
            <p className="text-xs text-slate-400 font-bold">Student</p>
          </div>
          <ChevronDown size={18} className="text-slate-800! hidden! sm:block!" />
        </div>
      </Dropdown>
    </header>
  );
};

export default StudentHeader;