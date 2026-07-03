import React, { useEffect, useState } from "react";
import HttpInterceptor from "../lib/HttpInterceptor";
import { RightOutlined } from "@ant-design/icons";
import { MoveRight } from "lucide-react";

const BookingStatus = () => {

    const [BookingInfo, SetBookingInfo] = useState<any>([])
    console.log(BookingInfo)
   
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const info = [
    {
      heading: "Subject",
      text: "Marathi",
    },
    {
      heading: "Slot",
      text: "Morning",
    },
    {
      heading: "Applied Date",
      text: "27/05/26",
    },
    {
      heading: "Hourly Rate",
      text: "500 rs",
    },
  ];

  useEffect(()=>{
         TeacherBooking()
  },[])

  const TeacherBooking = async() => { 
        try{
             const {data} = await HttpInterceptor.get('/teacher/student/bookings')
             SetBookingInfo(data)
        }
        catch(err)
        {
            console.log(err)
        }
   }
  
  return (
    
    <div className="max-w-5xl mx-auto py-8 space-y-5">

  <div className="flex justify-between items-center">
    <div>
      <h1 className="text-3xl font-bold text-slate-800">
        My Bookings
      </h1>
      <p className="text-slate-500 mt-1">
        View all your booking requests.
      </p>
    </div>
  </div>

  {BookingInfo?.data?.map((item) => (
    <div
      key={item._id}
      className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition p-6"
    >
      {/* Top */}

      <div className="flex justify-between items-start">

        <div className="flex gap-4">

          <img
            src="/images/user.png"
            alt=""
            className="w-16 h-16 rounded-full object-cover"
          />

          <div>

            <h2 className="text-xl font-semibold text-slate-800">
              {item.teacherProfileId.userId.fullname}
            </h2>

            <p className="text-slate-500">
              {item.teacherProfileId.userId.email}
            </p>

            <p className="text-slate-500">
              {item.teacherProfileId.userId.mobile}
            </p>

          </div>

        </div>

        <span
          className={`px-4 py-1 rounded-full text-sm font-medium
          ${
            item.status === "approved"
              ? "bg-green-100 text-green-600"
              : item.status === "pending"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {item.status}
        </span>

      </div>

      {/* Details */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">

        <div>
          <p className="text-slate-500 text-sm">
            Subject
          </p>

          <h3 className="font-semibold">
            {item.teacherProfileId.subject}
          </h3>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Slot
          </p>

          <h3 className="font-semibold">
            {item.slot}
          </h3>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Hourly Rate
          </p>

          <h3 className="font-semibold">
            ₹{item.teacherProfileId.price}/hr
          </h3>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Language
          </p>

          <h3 className="font-semibold capitalize">
            {item.teacherProfileId.language}
          </h3>
        </div>

      </div>

      {/* Bottom */}

      <div className="flex justify-between items-center mt-8 pt-5 border-t">

        <p className="text-slate-500 text-sm">
          Booked on{" "}
          {new Date(item.createdAt).toLocaleDateString()}
        </p>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
          View Teacher
        </button>

      </div>

    </div>
  ))}

</div>



  );
};

export default BookingStatus;
