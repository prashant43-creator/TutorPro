import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";

import ContactPage from "./components/pages/Landing page/Navigation Links/ContactUS";
import AboutUs from "./components/pages/Landing page/Navigation Links/AboutUs";
import HowItWorks from "./components/pages/Landing page/Navigation Links/Howitwork";
import FindTutors from "./components/pages/Landing page/Navigation Links/FindTutors";
import Context from "./Context";
import LandingPage from "./components/pages/Landing page/LandingPage";
import RedirectGuard from "./guards/RedirectGard";
import AuthGuard from "./guards/AuthGuard";
import CreateTeacherProfile from "./components/pages/Teacher Dashboard/CreateTeacherProfile";
import StudentDashboard from "./components/pages/Student Dashboard/StudentDashboard";
import TeacherDashboard from "./components/pages/Teacher Dashboard/TeacherDashboard";
import TeacherProfile from "./components/pages/Teacher Dashboard/TeacherProfile";
import BookingStatus from "./components/BookingStatus";
import FindTutor from "./components/pages/Landing page/Navigation Links/FindTutors";
import MyBookings from "./components/pages/Student Dashboard/Mybookings/BookingFilter";
import StudentProfile from "./components/pages/Student Dashboard/MyProfile/StudentProfile";
import RequestStatus from "./components/RequestStatus";
import TeacherMyBooking from "./components/pages/Teacher Dashboard/Teacher Navigations/MyBooking";
import TeacherSettings from "./components/pages/Teacher Dashboard/Teacher Navigations/TeacherSettings";
import TeacherDetails from "./components/pages/Teacher Dashboard/TeacherDetails";
import Settings from "./components/pages/Student Dashboard/Settings/Settings";

const App = () => {
  const [session, setSession] = useState(null);
  const [liveActiveSession, setliveActiveSession] = useState(null);

  return (
    <Context.Provider
      value={{ session, setSession, liveActiveSession, setliveActiveSession }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
           <Route
              path="/contact-us"
              element={<ContactPage />}
            />
            <Route
              path="/about-us"
              element={<AboutUs />}
            />
            <Route
              path="/howitworks"
              element={<HowItWorks />}
            />
             <Route
              path="/find-tutors"
              element={<FindTutors />}
            />
          <Route element={<RedirectGuard />}>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Route>

          <Route element={<AuthGuard />}>
            <Route
              path="/app/create-profile"
              element={<CreateTeacherProfile />}
            />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route
              path="/teacher/profile/:teacherProfileId"
              element={<TeacherDetails />}
            />
            <Route path="/teacher/profile" element={<TeacherProfile />} />
            {/* <Route path="/teacher/profile/edit" element={<EditTeacherProfile />} /> */}
            <Route path="/admin/dashboard" element={<BookingStatus />} />
            <Route
              path="/student/dashboard/find-tutors"
              element={<FindTutor />}
            />
            <Route
              path="/student/dashboard/my-bookings"
              element={<MyBookings />}
            />
            <Route
              path="/student/dashboard/my-profile"
              element={<StudentProfile />}
            />
            <Route path="/student/dashboard/settings" element={<Settings />} />
            <Route
              path="/teacher/dashboard/request"
              element={<RequestStatus />}
            />
            <Route
              path="/teacher/dashboard/my-bookings"
              element={<TeacherMyBooking />}
            />
            <Route
              path="/teacher/dashboard/settings"
              element={<TeacherSettings />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </Context.Provider>
  );
};

export default App;
