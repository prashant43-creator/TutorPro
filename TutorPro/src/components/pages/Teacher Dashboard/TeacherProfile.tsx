import React, { useContext, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { Avatar, Button, Card, Divider, Tag, Spin, Empty } from "antd";

import {
  Edit2,
  Mail,
  Phone,
  BookOpen,
  Clock3,
  IndianRupee,
} from "lucide-react";
import Context from "../../../Context";
import HttpInterceptor from "../../../lib/HttpInterceptor";
import Sidebar from "../Sidebar";
import Header from "../Student Dashboard/Header";


const TeacherProfile = () => {
  const [profile, setProfile] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { session } = useContext(Context);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const { data } = await HttpInterceptor.get("/teacher/profile");
      setProfile(data.profile);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    // FIXED: Main Layout Wrappers with proper Flex alignment
    <div className="flex w-full min-h-screen bg-gray-50">
      
      {/* Sidebar Component */}
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* FIXED: Content Viewport and correct width alignment */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        
        {/* Header */}
        <Header setMobileMenuOpen={setMobileMenuOpen} />

        {/* Scrollable Main Area - Max width kept 5xl as your original layout */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl w-full mx-auto space-y-6">
            
            {/* Header Card */}
            <Card className="rounded-3xl shadow-sm border-0">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                {/* Left Side */}
                <div className="flex flex-col md:flex-row items-center gap-5">
                  <Avatar size={90} className="bg-blue-500 text-3xl">
                    {session?.fullname?.charAt(0)}
                  </Avatar>

                  <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold text-slate-800">
                      {session?.fullname}
                    </h1>

                    <p className="text-slate-500 mt-1">Teacher</p>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500">
                        <Mail size={16} />
                        <span>{session?.email}</span>
                      </div>

                      <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500">
                        <Phone size={16} />
                        <span>{session?.mobile}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <Button
                  type="primary"
                  size="large"
                  icon={<Edit2 size={18} />}
                  onClick={() => navigate("/teacher/profile/edit")}
                >
                  Edit Profile
                </Button>
              </div>
            </Card>

            {/* Professional Information */}
            <Card
              title="Professional Information"
              className="rounded-3xl shadow-sm border-0"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Subjects */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={18} />
                    <h3 className="font-semibold">Subjects</h3>
                  </div>

                  {profile?.subject ? (
                    <div className="flex flex-wrap gap-2">
                      <Tag color="blue">{profile.subject}</Tag>
                    </div>
                  ) : (
                    <Empty
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      description="No subjects found"
                    />
                  )}
                </div>

                {/* Experience */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock3 size={18} />
                    <h3 className="font-semibold">Experience</h3>
                  </div>

                  <p className="text-slate-600 text-lg">
                    {profile?.experience || 0} Years
                  </p>
                </div>

                {/* Hourly Rate */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <IndianRupee size={18} />
                    <h3 className="font-semibold">Hourly Rate</h3>
                  </div>

                  <p className="text-slate-600 text-lg">
                    ₹{profile?.price || 0}/hr
                  </p>
                </div>

                {/* Available Slots */}
                <div>
                  <h3 className="font-semibold mb-3">Available Slots</h3>

                  {profile?.availableSlots?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {profile.availableSlots.map((slot) => (
                        <Tag key={slot} color="green">
                          {slot}
                        </Tag>
                      ))}
                    </div>
                  ) : (
                    <Empty
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      description="No slots available"
                    />
                  )}
                </div>
              </div>

              <Divider />

              {/* Bio */}
              <div>
                <h3 className="font-semibold mb-3">About Me</h3>

                <p className="text-slate-600 leading-8">
                  {profile?.language || "No bio added yet."}
                </p>
              </div>
            </Card>

          </div>
        </div>

      </div>
    </div>
  );
};

export default TeacherProfile;