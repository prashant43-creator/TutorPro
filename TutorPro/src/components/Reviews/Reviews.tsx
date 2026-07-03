import { useEffect, useState } from "react";
import { MoveRight, Star } from "lucide-react";
import HttpInterceptor from "../../lib/HttpInterceptor";

interface Props {
  teacherProfileId?: string;
}

const TeacherReviews = ({ teacherProfileId }: Props) => {
  const [ReviewData, SetreviewData] = useState<any>({
    count: 0,
    data: [],
  });

  useEffect(() => {
    GetReviews();
  }, []);

  const GetReviews = async () => {
    const { data } = await HttpInterceptor.get(
      `teacher/review/teacher/${teacherProfileId}`
    );

    SetreviewData(data);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Student Reviews</h2>

          <p className="text-slate-500 mt-1">
            See what students are saying about this teacher.
          </p>
        </div>

        {/* Overall Rating */}
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">4.8</h3>
          </div>

          <div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <p className="text-sm text-slate-500">124 Reviews</p>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="mt-8 space-y-5">
        {ReviewData.data.map((item: any) => (
          <div
            key={item._id}
            className="border border-slate-400 rounded-xl p-5 hover:shadow-md transition"
          >
            {/* Top Section */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">
                  PS
                </div>

                {/* User Info */}
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {item.studentId.fullname}
                  </h3>

                  <p className="text-sm text-slate-500">2 days ago</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= item.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-300"
                    }
                  />
                ))}
              </div>
            </div>

            {/* Review Text */}
            <p className="mt-4 text-slate-600 leading-7">{item.reviewText}</p>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-8 flex justify-center">
        <button className="border border-slate-400 px-6 py-3 rounded-xl font-medium text-slate-200 bg-slate-700 hover:bg-slate-800 transition flex gap-3 items-center">
          Load More Reviews <MoveRight />
        </button>
      </div>
    </div>
  );
};

export default TeacherReviews;
