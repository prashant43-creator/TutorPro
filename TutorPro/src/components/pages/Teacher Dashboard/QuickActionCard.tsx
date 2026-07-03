import React from 'react';

const QuickActionCard = ({ icon, title, desc }) => {
  return (
    <div className=" border border-slate-300 hover:border-blue-100 p-4 rounded-2xl flex flex-col items-center text-center cursor-pointer shadow-sm hover:shadow-md">
      <div className="w-12 h-11 bg-slate-200  rounded-full flex items-center justify-center transition-all mb-3">
        {icon}
      </div>
      <h4 className="font-bold text-slate-600 text-xl md:text-sm">{title}</h4>
      <p className="text-slate-400 text-[14px] md:text-[15px] mt-1  leading-tight">{desc}</p>
    </div>
  );
};

export default QuickActionCard;