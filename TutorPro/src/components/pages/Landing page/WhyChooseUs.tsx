import React from "react";
import {
  ShieldCheck,
  BadgeCheck,
  Clock3,
  Wallet,
  BookOpen,
  Headphones,
} from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Verified Teachers",
      description:
        "All tutors are verified to ensure quality and trust.",
      icon: <ShieldCheck size={34} className="text-green-600" />,
      bg: "bg-green-100",
    },
    {
      title: "Experienced Tutors",
      description:
        "Learn from qualified teachers with years of teaching experience.",
      icon: <BadgeCheck size={34} className="text-blue-600" />,
      bg: "bg-blue-100",
    },
    {
      title: "Flexible Schedule",
      description:
        "Book sessions according to your preferred time slot.",
      icon: <Clock3 size={34} className="text-orange-600" />,
      bg: "bg-orange-100",
    },
    {
      title: "Affordable Pricing",
      description:
        "Choose tutors that fit your budget with transparent pricing.",
      icon: <Wallet size={34} className="text-purple-600" />,
      bg: "bg-purple-100",
    },
    {
      title: "Multiple Subjects",
      description:
        "Explore tutors across Mathematics, Science, English and more.",
      icon: <BookOpen size={34} className="text-pink-600" />,
      bg: "bg-pink-100",
    },
    {
      title: "24/7 Support",
      description:
        "Need help? Our support team is always ready to assist you.",
      icon: <Headphones size={34} className="text-cyan-600" />,
      bg: "bg-cyan-100",
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Why TutorPro
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose TutorPro?
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-gray-500 leading-7">
            We make learning simple, flexible and effective by connecting
            students with experienced tutors.
          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-slate-50 rounded-3xl border border-gray-100 p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              <div
                className={`${feature.bg} w-16 h-16 rounded-2xl flex items-center justify-center`}
              >
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-500 leading-7">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

        {/* CTA */}

        <div className="mt-16 text-center">

          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-lg">
            Start Learning Today
          </button>

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;