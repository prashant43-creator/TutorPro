import {  useEffect, useState } from "react";
import {
  BookOpen,
  User2Icon,
  MailIcon,
  PhoneCall,
  Book,
} from "lucide-react";
import HttpInterceptor from "../../../lib/HttpInterceptor";
import { Avatar, Card, Divider } from "antd";


const AdminDashboard = () => {
  const [Analytics, setAnalytics] = useState(null);
  console.log(Analytics)
  

  const TeacherAnlytic = async () => {
    try {
      const { data } = await HttpInterceptor.get("/teacher/admin/stats");
      setAnalytics(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    TeacherAnlytic();
  }, []);

  const statsCards = [
  {
    title: "Total Bookings",
    value: Analytics?.stats.totalUsers || 0,
    icon: BookOpen,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-500",
  },
  {
    title: "Total Profiles",
    value: Analytics?.stats?.totalProfiles || 0,
    icon: User2Icon,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-500",
  },
  {
    title: "Total Users",
    value: Analytics?.stats?.totalUsers || 0,
    icon: User2Icon,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-800",
  }
];

  return (
    <div className="min-h-screen py-5 px-3 space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Teacher Analytics</h1>

        <p className="text-slate-500 mt-2">
          Monitor your bookings, reviews and overall teaching performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {
            statsCards.map((card)=>(
                <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">{card.title} </p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                  {card.value}
              </h2>
            </div>

            <div className={`w-14 h-14 rounded-2xl  flex items-center justify-center ${card.iconBg}`}>
              <card.icon className={`${card.iconColor}`} size={28} />
            </div>
          </div>
        </div>
            ) )
        } 
      </div>

      <Divider className=" bg-gray-500!"/>

       <div className="text-3xl font-bold text-slate-900">
            <h1>Teacher Info</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
  {Analytics?.teachers?.map((item) => (
    <Card 
       
      className="border border-gray-300 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex flex-col p-5">
        
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <Avatar 
            src="/images/user.png"
            className="w-20 h-20 mb-3 border-2 border-gray-200" 
          />
          <h1 className="font-semibold text-xl text-gray-800">
            {item.userId.fullname}
          </h1>
          <p className="text-blue-600 font-medium mt-1">{item.subject}</p>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 mb-6 text-gray-600">
          <div className="flex items-center gap-3">
            <MailIcon className="text-gray-400" />
            <p className="text-sm break-all">{item.userId.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <PhoneCall className="text-gray-400" />
            <p className="text-sm">{item.userId.mobile}</p>
          </div>
        </div>

        {/* Professional Details */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm mb-6">
          <div>
            <label className="text-gray-500 block">Experience</label>
            <p className="font-medium">{item.experience} Years</p>
          </div>
          <div>
            <label className="text-gray-500 block">Price</label>
            <p className="font-medium text-green-600">₹{item.price}/hr</p>
          </div>
          <div>
            <label className="text-gray-500 block">Language</label>
            <p className="font-medium">{item.language || "Not Added"}</p>
          </div>
          <div>
            <label className="text-gray-500 block">Rating</label>
            <p className="font-medium">{item.averageRating} ⭐</p>
          </div>
        </div>

        {/* Available Slots */}
        <div className="mb-6">
          <label className="text-gray-500 block text-sm mb-1">Available Slots</label>
          <p className="font-medium text-gray-700 ">{item.availableSlots || "No slots available"}</p>
        </div>

        {/* Reviews */}
        <div className="flex justify-between items-center mb-6 text-sm">
          <div className="flex items-center gap-1">
            <Book className="text-gray-400" />
            <p>{item.reviewsCount} Reviews</p>
          </div>
        </div>

        {/* Delete Button */}
        <button 
          
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-colors"
        >
          Delete Profile
        </button>

      </div>
    </Card>
  ))}
</div>
        
        
    </div>
  );
};

export default AdminDashboard;
