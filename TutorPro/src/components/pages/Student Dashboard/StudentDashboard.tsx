
import { Button } from 'antd';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

import { useState } from 'react';
import Sidebar from '../Sidebar';
import StudentHeader from '../../StudentHeader';
import StatCard from '../Teacher Dashboard/StatCard';
import BookingRow from '../Teacher Dashboard/BookingRow';
import QuickActionCard from '../Teacher Dashboard/QuickActionCard';
import RecentActivityItem from '../Teacher Dashboard/RecentActivityItem';

const StudentDashboard = () => {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Mock Data - जसे इमेज मध्ये आहे तसेच
  const stats = [
    { id: 1, title: 'Total Bookings', value: 12, type: 'total', countColor: 'text-blue-600', bgColor: 'bg-blue-50' },
    { id: 2, title: 'Approved', value: 8, type: 'approved', countColor: 'text-green-600', bgColor: 'bg-green-50' },
    { id: 3, title: 'Pending', value: 3, type: 'pending', countColor: 'text-amber-500', bgColor: 'bg-amber-50' },
    { id: 4, title: 'Cancelled', value: 1, type: 'cancelled', countColor: 'text-red-500', bgColor: 'bg-red-50' },
  ];

  const bookings = [
    {
      id: 1,
      tutorName: 'Prashant Shinde',
      role: 'Maths Tutor',
      rating: 4.8,
      reviews: 32,
      subject: 'Mathematics',
      appliedDate: '17/08/2024',
      slot: 'Morning (8AM - 10AM)',
      hourlyRate: '₹500/hr',
      status: 'Pending',
      image: '/images/user.png', // Mock image
    },
    {
      id: 2,
      tutorName: 'Sneha Kulkarni',
      role: 'Science Tutor',
      rating: 4.6,
      reviews: 18,
      subject: 'Science',
      appliedDate: '15/08/2024',
      slot: 'Afternoon (2PM - 4PM)',
      hourlyRate: '₹450/hr',
      status: 'Approved',
      image: '/images/user.png'
    },
    {
      id: 3,
      tutorName: 'Rohit Deshmukh',
      role: 'English Tutor',
      rating: 4.7,
      reviews: 25,
      subject: 'English',
      appliedDate: '12/08/2024',
      slot: 'Evening (6PM - 8PM)',
      hourlyRate: '₹400/hr',
      status: 'Cancelled',
      image: '/images/user.png'
    },
  ];

  const activities = [
    { id: 1, text: 'Your booking request to Prashant Shinde is pending', date: '17 August 2024', time: '10:30 AM', status: 'pending' },
    { id: 2, text: 'Your booking with Sneha Kulkarni has been approved', date: '15 August 2024', time: '02:15 PM', status: 'approved' },
    { id: 3, text: 'You submitted a review for Rohit Deshmukh', date: '12 August 2024', time: '08:45 PM', status: 'review' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-200 font-sans text-slate-800">
      {/* Sidebar - Desktop वर दिसेल, Mobile वर रिस्पॉन्सिव्ह होईल */}
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}/>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64">
        <StudentHeader />

        <main className="p-3 md:p-8 max-w-7xl mx-auto ">
          
          {/* Welcome Banner Card */}
          <div className="relative bg-gray-200 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center overflow-hidden">
            <div className="space-y-3 z-10 max-w-xl">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Welcome back, Prashant
              </h1>
              <p className="text-black/60 text-xl md:text-base">
                Manage your bookings, find tutors and continue your learning journey.
              </p>
            </div>
            {/* Vector Illustration Placeholder (तुम्ही इमेज किंवा SVG टाकू शकता) */}
            <div className="hidden md:block w-48 h-32 bg-indigo-50 rounded-lg opacity-60"></div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4  rounded-xl ">
            {stats.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>

          {/* Booking Status Section */}
          <div className="space-y-4 mt-6 bg-white rounded-xl p-5">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Booking Status</h2>
              <Button type="link" className="flex! items-center! gap-1 text-blue-500! font-bold!">
                View All <ArrowRight size={16} />
              </Button>
            </div>
            <div className="space-y-4">
              {bookings.map((booking) => (
                <BookingRow key={booking.id} booking={booking} />
              ))}
            </div>
          </div>

          {/* Bottom Responsive Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left/Middle Column (Quick Actions & Recent Activity) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <div className="space-y-4 bg-white mt-5 p-5">
                <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>
                <div className="grid grid-cols-3 gap-4">
                  <QuickActionCard icon={<Search className="text-blue-600" />} title="Find Tutors" desc="Search and explore tutors for you" />
                  <QuickActionCard icon={<Calendar className="text-green-600" />} title="My Bookings" desc="View all your bookings" />
                  <QuickActionCard icon={<User className="text-indigo-600" />} title="My Profile" desc="View and update your profile" />
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                <div className="divide-y divide-slate-100">
                  {activities.map((act) => (
                    <RecentActivityItem key={act.id} item={act} />
                  ))}
                </div>
                <div className="text-center pt-2">
                  <Button type="link" className="text-blue-600 font-medium flex items-center gap-1 mx-auto">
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
                  <h4 className="font-bold text-slate-900 text-xl  ">Become a Better Learner</h4>
                  <p className="text-slate-700  mt-1 leading-relaxed">Book sessions regularly and achieve your learning goals.</p>
                </div>
                <Button type="primary" size="large" className="bg-indigo-600! hover:bg-indigo-700! border-none! w-max! rounded-xl! text-sm! font-medium!">
                  Explore Tutors
                </Button>
              </div>

              {/* Need Help Banner */}
              <div className="bg-green-400/20 border border-blue-100/50 rounded-2xl p-6 flex flex-col justify-between h-56">
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">Need Help?</h4>
                  <p className="text-black  mt-1 leading-relaxed">If you have any questions or need support, we are here to help you.</p>
                </div>
                <Button size="large" type="primary"className="text-blue-600! border-blue-200! hover:border-blue-400! w-max rounded-xl! text-white! text-sm! font-medium!" >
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

export default StudentDashboard;