import React from "react";
import { ArrowRight, UserPlus } from "lucide-react";

const ReadyToLearn = () => {
  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-5">

        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 px-8 py-14 md:px-14 md:py-20">

          {/* Background Blur */}

          <div className="absolute -top-16 -left-16 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

            {/* Left */}

            <div>

              <span className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold">

                🚀 Start Your Journey Today

              </span>

              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white leading-tight">

                Ready to Start
                <br />
                Learning with
                <span className="text-yellow-300"> TutorPro?</span>

              </h2>

              <p className="mt-6 text-blue-100 text-lg leading-8 max-w-xl">

                Join thousands of students who are already learning
                from experienced and verified tutors. Find your
                perfect tutor today and achieve your academic goals.

              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">

                <button className="flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-7 py-4 rounded-xl hover:bg-gray-100 transition">

                  Find Tutors

                  <ArrowRight size={18} />

                </button>

                <button className="flex items-center justify-center gap-2 border border-white text-white font-semibold px-7 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition">

                  <UserPlus size={18} />

                  Create Account

                </button>

              </div>

            </div>

            {/* Right */}

            <div className="hidden lg:flex justify-center">

              <img
                src="/images/calender.png"
                alt="Learning Illustration"
                className="w-[420px] object-contain"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ReadyToLearn;