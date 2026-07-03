import React from 'react';
import { Tag } from 'antd';
import { Star } from 'lucide-react';

const BookingRow = ({ booking }) => {
  const getStatusTag = (status) => {
    const configs = {
      Pending: { color: 'warning', text: 'Pending' },
      Approved: { color: 'success', text: 'Approved' },
      Cancelled: { color: 'error', text: 'Cancelled' }
    };
    const config = configs[status] || configs.Pending;
    return <Tag color={config.color} className=" px-3  text-blue-500! py-1 rounded-lg! border-none!">{config.text}</Tag>;
  };

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:border-slate-200">
      {/* Left Profile Info */}
      <div className="flex items-center gap-4">
        <img src={booking.image} alt={booking.tutorName} className="w-14 h-14 rounded-full object-cover border border-slate-100" />
        <div>
          <h4 className="font-bold text-slate-800 text-base">{booking.tutorName}</h4>
          <p className="text-xs text-slate-400 font-medium">{booking.role}</p>

          <div className="flex items-center gap-1 text-xs font-bold text-amber-400 mt-3">
            <Star size={18} fill="currentColor" /> {booking.rating} 
            <span className="text-slate-500 font-medium ml-3">({booking.reviews} reviews)</span>
          </div>
        </div>
      </div>

      {/* Middle Specs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2  md:text-sm flex-1 md:max-w-2xl px-2 border-t border-t-gray-400">
        <div>
          <p className="text-slate-800 font-medium">Subject</p>
          <p className="font-semibold text-slate-600 mt-2">{booking.subject}</p>
        </div>
        <div>
          <p className="text-slate-800 font-medium">Applied Date</p>
          <p className="font-semibold text-slate-600 mt-2">{booking.appliedDate}</p>
        </div>
        <div className='mt-3'>
          <p className="text-slate-800 font-medium">Slot</p>
          <p className="font-semibold text-slate-600 mt-2">{booking.slot}</p>
        </div>
        <div className='mt-3'>
          <p className="text-slate-800 font-medium">Hourly Rate</p>
          <p className="font-medium text-slate-600 mt-2">{booking.hourlyRate}</p>
        </div>
      </div>

      {/* Right Status badge */}
      <div className="flex justify-end items-center md:block font-medium">
        {getStatusTag(booking.status)}
      </div>
    </div>
  );
};

export default BookingRow;