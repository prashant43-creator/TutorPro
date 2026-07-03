import { Button, Card } from "antd";
import { Search, Calendar, User, ArrowRight } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import Context from "../../../Context";
import HttpInterceptor from "../../../lib/HttpInterceptor";
import Header from "../Student Dashboard/Header";
import Sidebar from "../Sidebar";
import QuickActionCard from "./QuickActionCard";
import RecentActivityItem from "./RecentActivityItem";


const TeacherDashboard = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {session} = useContext(Context)
  const [stat, setstats] = useState(null)
 
  const stats = [
    {
      text: "Total Bookings",
      value: stat?.analytics?.bookings.total,
      bgColor: "bg-blue-200/20",
    },
    {
      text: "Pending Request",
      value: stat?.analytics?.bookings.pending,
      bgColor: "bg-orange-200/20",
    },
    {
      text: "Approved Sessions",
      value: stat?.analytics?.bookings.approved,
      bgColor: "bg-red-200/50",
    },
    {
      text: "Reviews Rating",
      value: stat?.analytics?.reviews.averageRating,
      bgColor: "bg-yellow-200/80",
    },
  ];

  const bookings = [
    {
      id: 1,
      tutorName: "Prashant Shinde",
      role: "Maths Tutor",
      rating: 4.8,
      reviews: 32,
      subject: "Mathematics",
      appliedDate: "17/08/2024",
      slot: "Morning (8AM - 10AM)",
      hourlyRate: "₹500/hr",
      status: "Pending",
      image: "/images/user.png", // Mock image
    },
    {
      id: 2,
      tutorName: "Sneha Kulkarni",
      role: "Science Tutor",
      rating: 4.6,
      reviews: 18,
      subject: "Science",
      appliedDate: "15/08/2024",
      slot: "Afternoon (2PM - 4PM)",
      hourlyRate: "₹450/hr",
      status: "Approved",
      image: "/images/user.png",
    },
    {
      id: 3,
      tutorName: "Rohit Deshmukh",
      role: "English Tutor",
      rating: 4.7,
      reviews: 25,
      subject: "English",
      appliedDate: "12/08/2024",
      slot: "Evening (6PM - 8PM)",
      hourlyRate: "₹400/hr",
      status: "Cancelled",
      image: "/images/user.png",
    },
  ];

  const activities = [
    {
      id: 1,
      text: "Your booking request to Prashant Shinde is pending",
      date: "17 August 2024",
      time: "10:30 AM",
      status: "pending",
    },
    {
      id: 2,
      text: "Your booking with Sneha Kulkarni has been approved",
      date: "15 August 2024",
      time: "02:15 PM",
      status: "approved",
    },
    {
      id: 3,
      text: "You submitted a review for Rohit Deshmukh",
      date: "12 August 2024",
      time: "08:45 PM",
      status: "review",
    },
  ];

  useEffect(()=>{
      getTeacherAnalytics()
  },[])

  const getTeacherAnalytics = async() => { 
    try{
        const {data} = await HttpInterceptor.get("/teacher/analytics")
        setstats(data)
    }
    catch(err)
    {
      console.log(err)
    }
   }

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans text-slate-800">
      {/* Sidebar - Desktop वर दिसेल, Mobile वर रिस्पॉन्सिव्ह होईल */}
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}/>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64">
        <main className="p-3 md:p-8 max-w-7xl mx-auto ">
          <div>
            <Header setMobileMenuOpen={setMobileMenuOpen}/>
          </div>

          {/* Welcome Greeting */}
           
          <Card className="rounded-3xl shadow-sm border-0">

              <div className="flex lg:flex-row justify-between items-center gap-6">

                <div>

                  <h1 className="text-4xl font-medium text-gray-700">Welcome Back, <span className="text-blue-500 font-bold"> {session.fullname} </span>  </h1>

                  <div className="text-gray-500! font-medium leading-7">
                    Manage your account preferences.
                  </div>

                </div>

                <img
                  src="/images/calender.png"
                  className="w-44 lg:w-56"
                />

              </div>

    </Card>

          {/* Teacher stats */}
            <div className="grid md:grid-cols-4 gap-5 grid-cols-2 bg-white mb-5 rounded-xl">
               {
                  stats.map((item)=> (
                    <div className={`flex flex-col gap-3 ${item.bgColor} mt-5 gap-3 p-6 rounded-xl`}>
                          <h1 className="font-medium text-xl">{item.text} </h1>
                          <p className="text-3xl text-gray-600">{item.value} </p>
                    </div>
                  ))
               }
            </div>

          {/* Bottom Responsive Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left/Middle Column (Quick Actions & Recent Activity) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <div className="space-y-4 bg-white mt-5 p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <QuickActionCard
                    icon={<Search className="text-blue-600" />}
                    title="Find Tutors"
                    desc="Search and explore tutors for you"
                  />
                  <QuickActionCard
                    icon={<Calendar className="text-green-600" />}
                    title="My Bookings"
                    desc="View all your bookings"
                  />
                  <QuickActionCard
                    icon={<User className="text-indigo-600" />}
                    title="My Profile"
                    desc="View and update your profile"
                  />
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Recent Activity
                </h3>
                <div className="divide-y divide-slate-100">
                  {activities.map((act) => (
                    <RecentActivityItem key={act.id} item={act} />
                  ))}
                </div>
                <div className="text-center pt-2">
                  <Button
                    type="link"
                    className="text-blue-600 font-medium flex items-center gap-1 mx-auto"
                  >
                    View All Activity <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column (Banner widgets) */}
            <div className="space-y-6">
              {/* Become a better learner banner */}
              <div className="bg-violet-300/50 border border-indigo-100/50 rounded-2xl p-6 flex flex-col justify-between h-56">
                <div>
                  <h4 className="font-bold text-slate-900 text-xl  ">
                    Become a Better Learner
                  </h4>
                  <p className="text-slate-700  mt-1 leading-relaxed">
                    Book sessions regularly and achieve your learning goals.
                  </p>
                </div>
                <Button
                  type="primary"
                  size="large"
                  className="bg-indigo-600! hover:bg-indigo-700! border-none! w-max! rounded-xl! text-sm! font-medium!"
                >
                  Explore Tutors
                </Button>
              </div>

              {/* Need Help Banner */}
              <div className="bg-green-400/20 border border-blue-100/50 rounded-2xl p-6 flex flex-col justify-between h-56">
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">
                    Need Help?
                  </h4>
                  <p className="text-black  mt-1 leading-relaxed">
                    If you have any questions or need support, we are here to
                    help you.
                  </p>
                </div>
                <Button
                  size="large"
                  type="primary"
                  className=" border-blue-200! hover:border-blue-400! w-max rounded-xl! text-white! text-sm! font-medium!"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;
