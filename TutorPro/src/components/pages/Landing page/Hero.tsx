import React from "react";
import { ArrowRight, PlayCircle, Star, Users } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">

      {/* Background Blur */}

      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT ================= */}

          <div className="space-y-8">

            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-blue-700 font-medium text-sm">

              <Star size={16} fill="" />

              <span>#1 Platform for Quality Tuition</span>

            </div>

            {/* Heading */}

            <div className="space-y-5">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">

                Find the Perfect
                <br />

                <span className="text-blue-600">
                  Tutor
                </span>

                {" "}for Your

                <span className="block text-indigo-600">
                  Success
                </span>

              </h1>

              <p className="text-gray-600 text-lg leading-8 max-w-xl">

                Connect with experienced and verified tutors for
                personalized one-to-one learning. Improve your
                skills, achieve better grades, and learn at your
                own pace anytime, anywhere.

              </p>

            </div>

            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4">

              <button className="flex 
              cursor-pointer
              items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold shadow-lg hover:bg-blue-700 transition">

                Find Tutors

                <ArrowRight size={18} />

              </button>

              <button className="flex 
              cursor-pointer
              items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold hover:border-blue-500 hover:text-blue-600 transition">

                

                Become a Teacher

              </button>

            </div>


          </div>

          {/* ================= RIGHT ================= */}

          <div className="relative flex justify-center">

            {/* Floating Card 1 */}

            <div className="absolute top-6 left-0 z-20 hidden md:flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-2xl">

              <div className="rounded-full bg-blue-100 p-3">

                <Users className="text-blue-600" size={22} />

              </div>

              <div>

                <h3 className="font-bold text-lg">

                  200+

                </h3>

                <p className="text-sm text-gray-500">

                  Expert Tutors

                </p>

              </div>

            </div>

                        {/* Floating Rating Card */}

            <div className="absolute bottom-8 right-0 z-20 hidden md:flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-2xl">

              <div className="rounded-full bg-yellow-100 p-3">

                <Star
                  className="text-yellow-500"
                  fill="currentColor"
                  size={22}
                />

              </div>

              <div>

                <h3 className="font-bold text-lg">

                  4.8 / 5

                </h3>

                <p className="text-sm text-gray-500">

                  Student Rating

                </p>

              </div>

            </div>

            {/* Background Circle */}

            <div className="absolute h-[380px] w-[380px] rounded-full bg-red-100"></div>

            {/* Hero Image */}

            <img
              src="/images/calender.png"
              alt="Tutor Illustration"
              className="relative z-10 w-full max-w-lg object-contain"
            />

          </div>

        </div>

        {/* ================= Bottom Statistics ================= */}

        <div className="mt-40">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100 text-center hover:shadow-xl transition">

              <h2 className="text-3xl font-bold text-blue-600">

                500+

              </h2>

              <p className="mt-2 text-gray-800">

                Happy Students

              </p>

            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100 text-center hover:shadow-xl transition">

              <h2 className="text-3xl font-bold text-indigo-600">

                200+

              </h2>

              <p className="mt-2 text-gray-700">

                Verified Tutors

              </p>

            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100 text-center hover:shadow-xl transition">

              <h2 className="text-3xl font-bold text-emerald-600">

                30+

              </h2>

              <p className="mt-2 text-gray-700">

                Popular Subjects

              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100 text-center hover:shadow-xl transition">

              <h2 className="text-3xl font-bold text-amber-400">

                4.8★

              </h2>

              <p className="mt-2 text-gray-900">

                Average Rating

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;