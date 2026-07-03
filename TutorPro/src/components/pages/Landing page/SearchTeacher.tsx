import React, { useState, useEffect } from "react";

import axios from "axios";
import FilterSidebar from "../../FilterSidebar";
import BookingModal from "../../BookingModal";
import { useNavigate } from "react-router-dom";

const SearchTeacher: React.FC = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedTeacher, setselectedTeacher] = useState(null);
  const [isModal, setisModal] = useState(false);
  const navigate = useNavigate();

  const fetchFilteredTeachers = async (filterParams: any = {}) => {
    setLoading(true);
    try {
      const finalParams = {
        ...filterParams,
        subject: filterParams.subject || "English",
      };

      const response = await axios.get("http://localhost:8080/teacher/search", {
        params: finalParams,
        withCredentials: true,
      });

      if (response.data && response.data.data) {
        setTeachers(response.data.data); // teachers.length ab perfect chalega
      }
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredTeachers();
  }, []);

  // const handleBookNow = (teacher:any) => {
  //      setselectedTeacher(teacher)
  //      setisModal(true)
  //  }

  const ViewDetails = (teacherProfileId: any) => {
    navigate(`/teacher/profile/${teacherProfileId}`);
  };

  return (
    // बेसिक टेलविंड लेआउट - डावीकडे फिल्टर, उजवीकडे रिझल्ट
    <div className="flex flex-col md:flex-row gap-6 p-6 w-full">
      {/* डावी बाजू: आपला फिल्टर साईडबार */}
      <div className="w-full md:w-auto">
        <FilterSidebar onApplyFilters={fetchFilteredTeachers} />
      </div>

      <div className="flex-1 border border-gray-300 p-4 rounded-xl bg-white">
        <h2 className="text-xl font-bold mb-4">
          Available Teachers ({teachers.length})
        </h2>

        {loading ? (
          <p className="text-sm text-gray-500">
            Loading live data from database...
          </p>
        ) : teachers.length === 0 ? (
          <p className="text-sm text-gray-500">
            No teachers found matching these filters.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {teachers.map((tutor) => (
              <div
                key={tutor._id}
                className="border border-gray-200 p-3 rounded-lg text-sm"
              >
                <p className="font-bold text-gray-800">
                  🧑‍🏫 {tutor.userId?.fullname || "Tutor Name"}
                </p>
                <p className="text-gray-600">Subject: {tutor.subject}</p>
                <p className="text-gray-600">
                  Experience: {tutor.experience} Years
                </p>
                <p className="text-gray-600">Rate: ₹{tutor.price}/hr</p>

                {/* <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs" onClick={()=> handleBookNow(tutor)}>
                  Book Now
                </button> */}

                <button
                  className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs"
                  onClick={() => ViewDetails(tutor._id)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModal && selectedTeacher && (
        <BookingModal
          teacher={selectedTeacher}
          onClose={() => {
            setisModal(false);
            setselectedTeacher(null);
          }}
        />
      )}
    </div>
  );
};

export default SearchTeacher;
