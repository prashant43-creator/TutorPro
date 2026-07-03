import React from 'react';
import { CheckCircle2, Clock, Star } from 'lucide-react';
import { CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';

const RecentActivityItem = ({ item }) => {
  const getIcon = (status) => {
    if (status === 'approved') return <CheckCircleOutlined size={16} className="text-green-500!" />;
    if (status === 'pending') return <ClockCircleOutlined size={16} className="text-blue-500!" />;
    return <Star size={16} className="text-amber-500!" fill="currentColor" />;
  };

  return (
    <div className="flex items-start gap-3 py-3.5 text-xs md:text-xl">
      <div className="mt-3 p-1.5 bg-slate-300 rounded-full">
        {getIcon(item.status)}
      </div>
      <div className="flex-1">
        <p className="text-slate-800 font-medium leading-normal text-[15px]">{item.text}</p>
        <p className="font-medium text-gray-700 text-[14px] mt-1">{item.date}  •  {item.time}</p>
      </div>
    </div>
  );
};

export default RecentActivityItem;