import React, { useState } from 'react';
import { UserPlus, Search, CalendarCheck, BookOpen, GraduationCap, CheckCircle, ArrowRight } from 'lucide-react';
import Navbar from '../Navbar';
import FooterSection from '../FooterSection';

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('student');

  const studentSteps = [
    {
      icon: <UserPlus className="w-6 h-6" />,
      title: "1. Create an Account",
      desc: "Sign up as a student, fill in your learning preferences, and set up your quick profile.",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "2. Find Your Perfect Tutor",
      desc: "Search by subjects, filtering via flexible slots, expert languages, or hourly budget rates.",
      color: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      icon: <CalendarCheck className="w-6 h-6" />,
      title: "3. Book a Slot",
      desc: "Select a comfortable available session slot and send a direct request to the tutor.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "4. Start Learning",
      desc: "Once approved, connect directly with your tutor and boost your academic success!",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100"
    }
  ];

  const teacherSteps = [
    {
      icon: <UserPlus className="w-6 h-6" />,
      title: "1. Register as a Teacher",
      desc: "Create your professional educator account and highlight your tutoring goals.",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100"
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "2. Set Up Your Profile",
      desc: "Add your expertise subjects, hourly rates, languages, experience, and available slots.",
      color: "bg-purple-50 text-purple-600 border-purple-100"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "3. Manage Student Requests",
      desc: "Review incoming student requests instantly from your dashboard to accept or cancel them.",
      color: "bg-orange-50 text-orange-600 border-orange-100"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "4. Conduct Sessions",
      desc: "Connect with approved students on schedule and handle your custom teaching dashboard smoothly.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100"
    }
  ];

  const currentSteps = activeTab === 'student' ? studentSteps : teacherSteps;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
        <Navbar />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        
        {/* Top Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
          <span className="text-blue-600 font-bold text-sm tracking-widest uppercase block">Workflow</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight m-0">
            How <span className="text-blue-600">TutorConnect</span> Works
          </h1>
          <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed">
            Our platform seamlessly bridges the gap between eager students and expert educators in just a few clicks.
          </p>

          {/* Custom Responsive Tab Switcher */}
          <div className="pt-6 flex justify-center">
            <div className="bg-white border border-slate-200 p-1.5 rounded-2xl shadow-sm flex gap-1 w-full max-w-xs sm:max-w-sm">
              <button
                onClick={() => setActiveTab('student')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'student' 
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-100' 
                    : 'text-gray-500 hover:text-slate-800 bg-transparent'
                }`}
              >
                For Students
              </button>
              <button
                onClick={() => setActiveTab('teacher')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'teacher' 
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-100' 
                    : 'text-gray-500 hover:text-slate-800 bg-transparent'
                }`}
              >
                For Teachers
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Steps Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {currentSteps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all relative group">
              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shadow-sm ${step.color}`}>
                  {step.icon}
                </div>
                
                {/* Step Context */}
                <div className="space-y-1.5">
                  <h3 className="text-slate-800 font-bold text-base md:text-lg m-0">{step.title}</h3>
                  <p className="text-gray-500 text-xs md:text-sm font-medium leading-relaxed m-0">{step.desc}</p>
                </div>
              </div>

              {/* Decorative Right Arrow for Laptop screens (hidden on last card) */}
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10 text-slate-300 group-hover:text-blue-500 transition-colors">
                  <ArrowRight size={18} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Call To Action Block */}
        <div className="mt-16 md:mt-24 bg-gradient-to-r from-slate-800 to-indigo-950 p-8 md:p-12 rounded-3xl text-white shadow-sm text-center max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold m-0 text-white">Ready to take the next step?</h2>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto">
            Join TutorConnect today and experience a simplified way of global online learning and teaching.
          </p>
          <div className="pt-2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm">
              Get Started Now
            </button>
          </div>
        </div>

      </div>
      <FooterSection />
    </div>
  );
};

export default HowItWorks;