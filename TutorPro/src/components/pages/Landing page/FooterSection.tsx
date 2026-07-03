import React from "react";
import {
 
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FacebookOutlined, InstagramOutlined, LinkedinOutlined } from "@ant-design/icons";

const FooterSection = () => { 
  return (
    <footer className="bg-slate-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-5 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold text-white">

              Tutor
              <span className="text-blue-400">
                Pro
              </span>

            </h2>

            <p className="mt-5 leading-8 text-gray-400">

              TutorPro connects students with experienced,
              verified tutors for personalized learning.

            </p>

            <div className="flex gap-4 mt-8">

              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">

                <FacebookOutlined size={18} />

              </div>

              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition cursor-pointer">

                <InstagramOutlined size={18} />

              </div>

              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-500 transition cursor-pointer">

                <LinkedinOutlined size={18} />

              </div>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Quick Links

            </h3>

            <ul className="space-y-4">

              <li className="hover:text-blue-400 cursor-pointer transition">
                Home
              </li>

              <li className="hover:text-blue-400 cursor-pointer transition">
                Find Tutors
              </li>

              <li className="hover:text-blue-400 cursor-pointer transition">
                How It Works
              </li>

              <li className="hover:text-blue-400 cursor-pointer transition">
                About Us
              </li>

              <li className="hover:text-blue-400 cursor-pointer transition">
                Contact
              </li>

            </ul>

          </div>

          {/* Subjects */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Popular Subjects

            </h3>

            <ul className="space-y-4">

              <li>Mathematics</li>

              <li>Science</li>

              <li>English</li>

              <li>Marathi</li>

              <li>Computer</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">

              Contact

            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">

                <MapPin className="text-blue-400 mt-1" size={18} />

                <p>Mumbai, Maharashtra, India</p>

              </div>

              <div className="flex gap-3">

                <Phone className="text-blue-400 mt-1" size={18} />

                <p>+91 9876543210</p>

              </div>

              <div className="flex gap-3">

                <Mail className="text-blue-400 mt-1" size={18} />

                <p>support@tutorpro.com</p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-700 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400">

            © 2026 TutorPro. All Rights Reserved.

          </p>

          <div className="flex gap-6 text-sm">

            <p className="hover:text-blue-400 cursor-pointer transition">
              Privacy Policy
            </p>

            <p className="hover:text-blue-400 cursor-pointer transition">
              Terms & Conditions
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default FooterSection;