import React from "react";
import {
  Calculator,
  FlaskConical,
  BookOpen,
  Globe,
  Laptop,
  Atom,
} from "lucide-react";

const PopularSubjects = () => {
  const subjects = [
    {
      title: "Mathematics",
      teachers: "120+ Teachers",
      lessons: "250+ Lessons",
      icon: <Calculator size={34} className="text-blue-600" />,
      bg: "bg-blue-100",
    },
    {
      title: "Science",
      teachers: "95+ Teachers",
      lessons: "180+ Lessons",
      icon: <FlaskConical size={34} className="text-green-600" />,
      bg: "bg-green-100",
    },
    {
      title: "English",
      teachers: "140+ Teachers",
      lessons: "300+ Lessons",
      icon: <BookOpen size={34} className="text-purple-600" />,
      bg: "bg-purple-100",
    },
    {
      title: "Marathi",
      teachers: "80+ Teachers",
      lessons: "150+ Lessons",
      icon: <Globe size={34} className="text-orange-600" />,
      bg: "bg-orange-100",
    },
    {
      title: "Physics",
      teachers: "70+ Teachers",
      lessons: "140+ Lessons",
      icon: <Atom size={34} className="text-pink-600" />,
      bg: "bg-pink-100",
    },
    {
      title: "Computer",
      teachers: "160+ Teachers",
      lessons: "350+ Lessons",
      icon: <Laptop size={34} className="text-cyan-600" />,
      bg: "bg-cyan-100",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Explore Subjects
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            Popular Subjects
          </h2>

          <p className="mt-3 text-gray-500 max-w-2xl mx-auto leading-7">
            Learn from experienced tutors across a wide range of
            subjects and achieve your academic goals.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6 mt-14">

          {subjects.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col items-center text-center"
            >

              <div
                className={`${item.bg} w-16 h-16 rounded-2xl flex items-center justify-center`}
              >
                {item.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-800">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                {item.teachers}
              </p>

              <p className="text-gray-400 text-xs mt-1">
                {item.lessons}
              </p>

              <button className="mt-6 text-blue-600 font-semibold hover:text-blue-700 transition">
                View Tutors →
              </button>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="flex justify-center mt-12">

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-lg">
            View All Subjects
          </button>

        </div>

      </div>

    </section>
  );
};

export default PopularSubjects;