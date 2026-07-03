import React from "react";
import { Avatar, Button } from "antd";
import { Heart, Star, Check } from "lucide-react";

const TutorCard = ({ tutor, isWishlisted, onToggleWishlist }) => {
  const fullname = tutor.userId?.fullname || "Verified Tutor";

  const experienceText = tutor.experience
    ? `${tutor.experience}+ years exp`
    : "Fresher Tutor";

  return (
    <div className="group bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 p-5 flex flex-col gap-5">
      {/* Top */}
      <div className="flex justify-end">
    
        <button
          onClick={() => onToggleWishlist(tutor._id)}
          className="p-2 rounded-full hover:bg-slate-200 transition"
        >
          <Heart
            size={22}
            className={
              isWishlisted
                ? "text-rose-500 fill-rose-500"
                : "text-slate-400"
            }
          />
        </button>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <Avatar
            size={72}
            className="bg-indigo-200! text-indigo-500! font-medium! text-4xl! capitalize"
          >
            {fullname.charAt(0)}{fullname.charAt(9)}
          </Avatar>

          <span className="absolute bottom-0 right-0 bg-blue-500 rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
            <Check size={10} color="white" strokeWidth={4} />
          </span>
        </div>

        <h3 className="mt-3 font-bold text-lg text-slate-800">
          {fullname}
        </h3>

        <p className="text-md text-slate-500 mt-1">
          {tutor.subject} • {experienceText}
        </p>

        <div className="flex items-center gap-1 mt-5">
          <Star
            size={14}
            fill="currentColor"
            className="text-yellow-300"
          />
          <span className="font-semibold ">
            4.8
          </span>

          <span className="text-xs text-slate-600">
            (25 Reviews)
          </span>
        </div>

        <h2 className="mt-3 text-blue-500 font-bold text-lg">
          ₹{tutor.price} /hr
        </h2>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap justify-center gap-2">
        <span className="bg-blue-800 px-4 py-2 rounded-lg text-xs text-white capitalize font-medium">
          {tutor.language || "English"}
        </span>

        {tutor.availableSlots?.map((slot, idx) => (
          <div className="flex items-center">
             <span
            key={idx}
            className="bg-indigo-100 text-black/90 px-3 py-1 rounded-lg text-xs"
          >
            {slot.split(" ")[0]}
          </span>
          </div>
        ))}
      </div>

      {/* Button */}
      <Button
        className="w-full h-15 rounded-xl font-semibold border border-gray-400!"
        type="default"
      >
        View Profile
      </Button>
    </div>
  );
};

export default TutorCard;