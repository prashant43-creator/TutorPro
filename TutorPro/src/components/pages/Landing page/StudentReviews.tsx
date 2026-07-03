import React from "react";
import { Star, Quote } from "lucide-react";

const StudentReviews = () => {
  const reviews = [
    {
      name: "Rahul Sharma",
      subject: "Mathematics",
      rating: 5,
      review:
        "TutorPro helped me find an excellent Mathematics tutor. The booking process was quick and the sessions were very helpful.",
      image: "/images/user.png",
    },
    {
      name: "Priya Patil",
      subject: "Science",
      rating: 5,
      review:
        "Amazing platform! My Science tutor explained every concept clearly. Highly recommended for students.",
      image: "/images/user.png",
    },
    {
      name: "Sneha More",
      subject: "English",
      rating: 5,
      review:
        "Very professional tutors and flexible booking system. My English communication has improved a lot.",
      image: "/images/user.png",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Testimonials
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            What Our Students Say
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto leading-7">
            Thousands of students trust TutorPro to find qualified tutors
            and achieve better learning outcomes.
          </p>

        </div>

        {/* Review Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {reviews.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              <Quote
                size={42}
                className="text-blue-200"
              />

              <p className="mt-6 text-gray-600 leading-8">
                "{item.review}"
              </p>

              {/* Rating */}

              <div className="flex gap-1 mt-6">

                {[...Array(item.rating)].map((_, i) => (

                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400"
                    fill="currentColor"
                  />

                ))}

              </div>

              {/* Student */}

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
                />

                <div>

                  <h3 className="font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.subject} Student
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default StudentReviews;