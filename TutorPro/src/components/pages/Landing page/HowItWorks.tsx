import React from "react";
import { Search, CalendarCheck, GraduationCap } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <Search size={34} className="text-blue-600" />,
      title: "Find a Tutor",
      description:
        "Browse verified tutors based on subject, experience and hourly rate.",
      number: "01",
      bg: "bg-blue-100",
    },
    {
      icon: <CalendarCheck size={34} className="text-green-600" />,
      title: "Book a Session",
      description:
        "Choose your preferred time slot and send a booking request instantly.",
      number: "02",
      bg: "bg-green-100",
    },
    {
      icon: <GraduationCap size={34} className="text-purple-600" />,
      title: "Start Learning",
      description:
        "Attend your sessions, improve your skills and achieve your learning goals.",
      number: "03",
      bg: "bg-purple-100",
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Simple Process
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            How It Works
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-gray-500 leading-7">
            Start learning in just three simple steps. Find your tutor,
            book a session and begin your learning journey.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

          {steps.map((step, index) => (

            <div
              key={index}
              className="relative bg-slate-50 rounded-3xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Step Number */}

              <div className="absolute top-6 right-6 text-5xl font-extrabold text-gray-100">
                {step.number}
              </div>

              {/* Icon */}

              <div
                className={`${step.bg} w-16 h-16 rounded-2xl flex items-center justify-center`}
              >
                {step.icon}
              </div>

              {/* Title */}

              <h3 className="mt-6 text-2xl font-bold text-gray-800">
                {step.title}
              </h3>

              {/* Description */}

              <p className="mt-4 text-gray-500 leading-7">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;