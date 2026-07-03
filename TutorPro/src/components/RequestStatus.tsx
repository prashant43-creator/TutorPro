import React, { useEffect, useState } from "react";
import HttpInterceptor from "../lib/HttpInterceptor";
import Sidebar from "./pages/Sidebar";

import { Card, Empty, Spin } from "antd";
import Text from "antd/es/typography/Text";
import Header from "./pages/Student Dashboard/Header";

const RequestStatus = () => {
  const [BookingInfo, SetBookingInfo] = useState<any>({
    count: 0,
    data: [],
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    TeacherBooking();
  }, []);

  const TeacherBooking = async () => {
    try {
      setLoading(true);

      const { data } = await HttpInterceptor.get("/teacher/bookings");

      SetBookingInfo(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (
    bookingId: string,
    status: "approved" | "cancelled"
  ) => {
    try {
      await HttpInterceptor.put(`/teacher/status/${bookingId}`, {
        status,
      });

      TeacherBooking();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <div className="flex-1">
        <Header setMobileMenuOpen={setMobileMenuOpen} />

      <div className="p-3 sm:p-5 lg:p-7">

        {/* Hero Card */}

        <Card className="rounded-3xl border-0 shadow-md overflow-hidden">

          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8">

            <div className="text-center lg:text-left">

              <h1 className="text-3xl sm:text-4xl font-bold text-slate-700">
                Student Requests
              </h1>

              <Text className="!text-base sm:!text-lg !text-gray-500">
                Review and manage all incoming tuition booking requests.
              </Text>

            </div>

            <img
              src="/images/calender.png"
              alt="Calendar"
              className="w-40 sm:w-56 lg:w-64"
            />

          </div>

        </Card>

        {/* Total Requests */}

        <div className="mt-6">

          <div className="inline-flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow">

            <span className="font-semibold text-slate-700 text-lg">
              Total Requests
            </span>

            <span className="bg-blue-500 text-white px-4 py-1 rounded-full font-bold">
              {BookingInfo.count}
            </span>

          </div>

        </div>

        {/* Loading */}

        {loading ? (

          <div className="flex justify-center items-center py-20">
            <Spin size="large" />
          </div>

        ) : BookingInfo.data?.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-md mt-8">

            <Empty
              description="No booking requests found"
              className="py-14"
            />

          </div>

        ) : (

          <div className="flex flex-col gap-5 mt-8">

            {BookingInfo.data?.map((item: any, key: number) => (

              <div
                key={key}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 p-6"
              >

                {/* Card Header */}

                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 border-b border-slate-200 pb-5">

                  <div>

                    <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 capitalize">
                      👨‍🎓 {item.studentId.fullname}
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                      Booked on{" "}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>

                  </div>

                  <div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold capitalize inline-block

                      ${
                        item.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : item.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }
                      `}
                    >
                      {item.status}
                    </span>

                  </div>

                </div>

                {/* Booking Details */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">

                  <div>

                    <p className="text-gray-500 text-sm">
                      Subject
                    </p>

                    <p className="font-semibold text-slate-700 mt-1">
                      {item.subject}
                    </p>

                  </div>

                  <div>

                    <p className="text-gray-500 text-sm">
                      Preferred Slot
                    </p>

                    <p className="font-semibold text-slate-700 mt-1">
                      {item.slot}
                    </p>

                  </div>

                </div>

                {item.status === "pending" && (

                  <div className="flex flex-col sm:flex-row gap-3 mt-7">

                    <button
                      onClick={() =>
                        updateBookingStatus(item._id, "approved")
                      }
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                      ✅ Accept
                    </button>

                    <button
                      onClick={() =>
                        updateBookingStatus(item._id, "cancelled")
                      }
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                      ❌ Reject
                    </button>

                    {/* ---------- PART 2 STARTS FROM HERE ---------- */}
                                      </div>

                )}

              </div>

            ))}

          </div>

        )}

      </div>
      </div>
    </div>

  );
};

export default RequestStatus;