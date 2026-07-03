import React, { useState } from "react";
import { Star } from "lucide-react";
import HttpInterceptor from "../../lib/HttpInterceptor";

interface Props {
   teacherProfileId?: string
}

const ReviewForm = ({teacherProfileId}:Props) => {

  const [rating, setrating] = useState(0)
  const [reviewText, setreviewText] = useState<string>()


  const saveReviews = async(values:any) => { 
       try{

        if(rating === 0)
          return alert("Please select rating")

        if(!reviewText.trim())
          return alert('Please write a review')

            const {data} = await HttpInterceptor.post("/teacher/review",{    
          teacherProfileId,    
          rating,
          reviewText
       })

       console.log(data)
       alert('Reviews added succesfully')

       setrating(0)
       setreviewText("")
       }
       catch(err)
       {
        console.log(err)
       }
   }

  return (
    <div className="bg-white border border-slate-400 rounded-2xl shadow-sm p-6">
      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Write a Review</h2>

        <p className="text-slate-500 mt-1">
          Share your learning experience with this teacher.
        </p>
      </div>

      {/* Rating Section */}
      <div className="mt-8">
        <label className="block text-sm font-medium text-slate-700 mb-3">
          Your Rating
        </label>

        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className="p-2  transition"
              onClick={()=> setrating(star)}
            >
              <Star
                size={30}
                className="text-slate-700 hover:text-yellow-400 hover:fill-yellow-400 transition"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Review Text */}
      <div className="mt-8">
        <label className="block text-sm font-medium text-slate-700 mb-3">
          Your Review
        </label>

        <textarea
          rows={6}
          placeholder="Tell other students about your experience with this teacher..."
          value={reviewText}
          onChange={(e)=>setreviewText(e.target.value)}
          className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            text-slate-700
            placeholder:text-slate-400
            resize-none
            outline-none
            focus:border-indigo-500
            focus:ring-4
            focus:ring-indigo-100
          "
        />
      </div>

      {/* Character Count */}
      <div className="mt-2 flex justify-end">
        <span className="text-sm text-slate-600">0 / 500 characters</span>
      </div>

      {/* Submit Button */}
      <div className="mt-8">
        <button
          className="
            w-full
            sm:w-auto
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-medium
            px-8
            py-3
            rounded-xl
            transition
          "
          onClick={saveReviews}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default ReviewForm;
