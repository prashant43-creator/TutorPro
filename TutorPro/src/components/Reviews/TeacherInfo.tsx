import React from "react";

const TeacherInfo = () => {
  return (
    <div className="bg-white border border-slate-400 rounded-2xl shadow-sm p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 ">

        {/* Left Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

          {/* Teacher Avatar */}
          <div className="w-28 h-28 rounded-full bg-indigo-200 border-4 border-indigo-50 flex items-center justify-center text-3xl font-bold text-indigo-700 shrink-0">
            PS
          </div>

          {/* Teacher Details */}
          <div className="text-center sm:text-left">

            <h1 className="text-2xl font-bold text-slate-900">
              Prashant Shinde
            </h1>

            <p className="text-slate-500 mt-1">
              Experienced Mathematics Tutor
            </p>

            {/* Subjects */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                Mathematics
              </span>

              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                Physics
              </span>

              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                Chemistry
              </span>
            </div>

            {/* Experience & Rate */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-10 mt-5 ">

              <div className="sm:space-x-10  p-2 bg-amber-200/70" >
                <p className="text-sm text-slate-500">
                  Experience
                </p>

                <h3 className="text-xl font-semibold text-slate-800">
                  5+ Years
                </h3>
              </div>

              <div className="p-2 bg-amber-200/70">
                <p className="text-sm text-slate-500">
                  Hourly Rate
                </p>

                <h3 className=" font-semibold text-xl text-slate-800">
                  ₹500/hr
                </h3>
              </div>

            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-auto mt-5">
          <button className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition">
            Book Session
          </button>
        </div>

      </div>
    </div>
  );
};

export default TeacherInfo;