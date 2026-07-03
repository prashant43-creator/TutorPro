import React from "react";
import { Star, MapPin, BookOpen, Clock } from "lucide-react";
import { transferableAbortController } from "util";

const abc = () => {
  const teachers = [
    {
      name: "Priya Sharma",
      subject: "Mathematics",
      experience: "5 Years",
      price: "₹500/hr",
      rating: "4.9",
      image: "/images/user.png",
    },
    {
      name: "Rahul Patil",
      subject: "Science",
      experience: "4 Years",
      price: "₹450/hr",
      rating: "4.8",
      image: "/images/user.png",
    },
    {
      name: "Sneha More",
      subject: "English",
      experience: "6 Years",
      price: "₹600/hr",
      rating: "5.0",
      image: "/images/user.png",
    },
    {
      name: "Amit Kulkarni",
      subject: "Computer",
      experience: "3 Years",
      price: "₹550/hr",
      rating: "4.7",
      image: "/images/user.png",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Expert Tutors
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            Featured Teachers
          </h2>

          <p className="mt-3 text-gray-500 max-w-2xl mx-auto leading-7">
            Learn from experienced, verified and highly rated tutors
            across different subjects.
          </p>

        </div>

        {/* Teacher Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mt-16">

          {teachers.map((teacher, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-gray-100"
            >

              {/* Image */}

              <div className="flex justify-center pt-8">

                <img
                  src={teacher.image}
                  className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                />

              </div>

              {/* Content */}

              <div className="p-6 text-center">

                <h3 className="text-xl font-bold text-gray-900">
                  {teacher.name}
                </h3>

                <span className="inline-block mt-2 px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                  {teacher.subject}
                </span>

                {/* Rating */}

                <div className="flex justify-center items-center gap-1 mt-5">

                  <Star
                    size={18}
                    className="text-yellow-500"
                    fill="currentColor"
                  />

                  <span className="font-semibold">
                    {teacher.rating}
                  </span>

                </div>

                {/* Details */}

                <div className="mt-6 space-y-3 text-sm text-gray-600">

                  <div className="flex items-center justify-center gap-2">

                    <Clock size={16} />

                    {teacher.experience}

                  </div>

                  <div className="flex items-center justify-center gap-2">

                    <BookOpen size={16} />

                    {teacher.price}

                  </div>

                  <div className="flex items-center justify-center gap-2">

                    <MapPin size={16} />

                    Mumbai

                  </div>

                </div>

                {/* Button */}

                <button className="mt-8 w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold">

                  View Profile

                </button>

              </div>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="flex justify-center mt-14">

          <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-8 py-3 rounded-xl font-semibold">

            View All Teachers

          </button>

        </div>

      </div>

    </section>
  );
};

export default abc;