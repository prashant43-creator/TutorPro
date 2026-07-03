import { useEffect, useState } from "react";
import {
  BookOpen,
  Clock3,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Star,
  CheckCircle,
} from "lucide-react";
import HttpInterceptor from "../../lib/HttpInterceptor";

const TeacherAnalytics = () => {
  const [Analytics, setAnalytics] = useState(null);

  const TeacherAnlytic = async () => {
    try {
      const { data } = await HttpInterceptor.get("/teacher/analytics");
      setAnalytics(data?.analytics);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    TeacherAnlytic();
  }, []);

  const statsCards = [
  {
    title: "Total Bookings",
    value: Analytics?.bookings?.total || 0,
    icon: BookOpen,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-500",
  },
  {
    title: "Pending Requests",
    value: Analytics?.bookings?.pending || 0,
    icon: Clock3,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-500",
  },
  {
    title: "Approved Sessions",
    value: Analytics?.bookings?.approved || 0,
    icon: CheckCircle2,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-500",
  },
  {
    title: "Cancelled Sessions",
    value: Analytics?.bookings?.cancelled || 0,
    icon: XCircle,
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
  },
  {
    title: "Total Reviews",
    value: Analytics?.bookings?.cancelled || 0,
    icon: MessageSquare,
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
  },
  {
    title: "Average Rating",
    value: Analytics?.bookings?.cancelled || 0,
    icon: Star,
    iconBg: "bg-red-100",
    iconColor: "text-red-400",
  },
];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Teacher Analytics</h1>

        <p className="text-slate-500 mt-2">
          Monitor your bookings, reviews and overall teaching performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {
            statsCards.map((card)=>(
                <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">{card.title} </p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                  {card.value}
              </h2>
            </div>

            <div className={`w-14 h-14 rounded-2xl  flex items-center justify-center ${card.iconBg}`}>
              <card.icon className={`${card.iconColor}`} size={28} />
            </div>
          </div>
        </div>
            ) )
        }
        {/* Total Bookings */}
        {/* <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Total Bookings</p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                {Analytics?.bookings?.total ?? 0}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
              <BookOpen className="text-indigo-500" size={28} />
            </div>
          </div>
        </div> */}

        {/* Pending */}
        {/* <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Pending Requests</p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                {Analytics?.bookings?.pending}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-amber-200 flex items-center justify-center">
              <Clock3 className="text-amber-500" size={28} />
            </div>
          </div>
        </div> */}

        {/* Approved */}
        {/* <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Approved Sessions</p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                {Analytics?.bookings?.approved}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="text-emerald-900" size={28} />
            </div>
          </div>
        </div> */}

        {/* Cancelled */}
        {/* <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Cancelled Sessions</p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                {Analytics?.bookings?.cancelled}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">
              <XCircle className="text-red-400" size={28} />
            </div>
          </div>
        </div> */}

        {/* Reviews */}
        {/* <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Total Reviews</p>

              <h2 className="text-3xl font-medium text-slate-600 mt-3">
                {Analytics?.reviews?.totalReviews}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center">
              <MessageSquare className="text-violet-600" size={28} />
            </div>
          </div>
        </div> */}

        {/* Average Rating */}
        {/* <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Average Rating</p>

              <h2 className="text-3xl font-bold text-slate-900 mt-3 flex items-center gap-2">
                {Analytics?.reviews?.averageRating}
                <Star className="fill-yellow-400 text-yellow-400" size={24} />
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center">
              <Star className="text-yellow-500" size={28} />
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default TeacherAnalytics;
