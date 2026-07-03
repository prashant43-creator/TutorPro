import React from 'react';
import { Card } from 'antd';
import { Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';

const StatCard = ({ title, value, type, countColor, bgColor }) => {
  const getIcon = () => {
    switch(type) {
      case 'total': return <Calendar className="text-blue-900" size={28} />;
      case 'approved': return <CheckCircle2 className="text-green-900" size={28} />;
      case 'pending': return <Clock className="text-amber-900" size={28} />;
      case 'cancelled': return <XCircle className="text-red-900" size={28} />;
      default: return null;
    }
  };

  return (
    <Card className="rounded-2xl  shadow-indigo-600 shadow-xs hover:shadow-md transition-all bg-white! ">
      <div className="space-y-2">
        <p className="text-black/70 text-xl md:text-xl font-medium mt-1">{title}</p>
        <div className={`w-10 h-10 ${bgColor} rounded-xl flex items-center justify-center`}>
          {getIcon()}
        </div>
        <div>
          <p className={`text-5xl md:text-3xl font-medium `}>{value}</p>
          
        </div>
        
      </div>
    </Card>
  );
};

export default StatCard;