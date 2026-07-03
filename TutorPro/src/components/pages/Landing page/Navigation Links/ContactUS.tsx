import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import FooterSection from "../FooterSection";
import Navbar from "../Navbar";

const Contact = () => {
  return (
    <>
    <Navbar />
    <section className="py-20 bg-slate-50">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Contact Us
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            We'd Love to Hear From You
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto leading-7">
            Have questions about TutorPro? Need help finding a tutor?
            Send us a message and our team will get back to you as soon as possible.
          </p>

        </div>

        {/* Main Section */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">

          {/* Left Side */}

          <div className="space-y-6">

            <div>

              <h3 className="text-2xl font-bold text-gray-900">
                Get in Touch
              </h3>

              <p className="mt-3 text-gray-500 leading-7">
                Our support team is always available to help students
                and teachers with any questions regarding TutorPro.
              </p>

            </div>

            {/* Contact Cards */}

            <div className="space-y-5">

              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">

                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                  <Mail className="text-blue-600" />

                </div>

                <div>

                  <h4 className="font-semibold text-lg">
                    Email
                  </h4>

                  <p className="text-gray-500 mt-1">
                    support@tutorpro.com
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">

                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">

                  <Phone className="text-green-600" />

                </div>

                <div>

                  <h4 className="font-semibold text-lg">
                    Phone
                  </h4>

                  <p className="text-gray-500 mt-1">
                    +91 98765 43210
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">

                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">

                  <MapPin className="text-purple-600" />

                </div>

                <div>

                  <h4 className="font-semibold text-lg">
                    Address
                  </h4>

                  <p className="text-gray-500 mt-1">
                    Mumbai, Maharashtra, India
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-gray-100">

                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">

                  <Clock className="text-orange-600" />

                </div>

                <div>

                  <h4 className="font-semibold text-lg">
                    Working Hours
                  </h4>

                  <p className="text-gray-500 mt-1">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-500">
                    9:00 AM - 7:00 PM
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">

            <h3 className="text-2xl font-bold text-gray-900">
              Send us a Message
            </h3>

            <p className="mt-2 text-gray-500">
              Fill out the form below and we'll get back to you shortly.
            </p>

            <form className="mt-8 space-y-6">

              <div>

                <label className="block font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

              </div>

                            <div>

                <label className="block font-medium mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block font-medium mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

              </div>

              <div>

                <label className="block font-medium mb-2">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 resize-none"
                />

              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-4 text-white font-semibold hover:bg-blue-700 transition duration-300 shadow-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
    <FooterSection />
    
    </>
  );
};

export default Contact;