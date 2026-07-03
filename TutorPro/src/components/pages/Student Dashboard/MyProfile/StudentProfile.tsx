import React, { useContext, useEffect, useState } from "react";
import Header from "../Header";
import Sidebar from "../../Sidebar";
import {
  Avatar,
  Button,
  Card,
  Divider,
  Drawer,
  Form,
  Input,
  message,
  Select,
  Space,
  Tag,
  Typography,
} from "antd";
import { BookAlert, BookLock, Edit2, User } from "lucide-react";
import Context from "../../../../Context";
import HttpInterceptor from "../../../../lib/HttpInterceptor";

const { Title, Text } = Typography;

const { Option } = Select;

const StudentProfile = () => {
  const { session,setSession } = useContext(Context);
  console.log(session)
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm()
  // Personal Information Data
  const personalInfo = [
    { label: "Full Name", value: session?.fullname || "N/A" },
    { label: "Email ID", value: session?.email || "N/A" },
    { label: "Mobile Number", value: session?.mobile || "N/A" },
    { label: "Role", value: session?.role || "Student" },
    { label: "Joined On", value: "25 June 2026" },
  ];

  // Recent Activity
  const activities = [
    {
      icon: <BookAlert size={20} className="text-blue-600" />,
      text: "Booked Marathi Tutor",
    },
    {
      icon: <BookLock size={20} className="text-green-600" />,
      text: "Booking Approved",
    },
    {
      icon: <User size={20} className="text-purple-600" />,
      text: "Added Review",
    },
  ];

  const EditProfile = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const updateProfile = async(values:any)=>{

    try{

        await HttpInterceptor.put(
            "/auth/student/profile",
            values
        )

        const {data} = await HttpInterceptor.get(
   "/auth/session"
);

setSession(data);

message.success("Profile Updated");

setOpen(false);

        message.success(data.message)

       

    }

    catch(err){

        console.log(err)

        message.error("Unable to update profile")

    }
}
  

   

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header setMobileMenuOpen={setMobileMenuOpen} />

        {/* Main Scrollable Content */}
        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            {/* Welcome Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 bg-white rounded-2xl p-6 shadow-sm">
              <div>
                <Title level={2} className="mb-1 text-gray-800">
                  My Profile
                </Title>
                <Text className="text-gray-500 text-lg">
                  Manage your account information.
                </Text>
              </div>
              <img
                src="/images/calender.png"
                alt="Calendar"
                className="w-40 lg:w-52 h-auto object-contain hidden md:block"
              />
            </div>

            {/* Profile Card */}
            <Card className="mb-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-2">
                <Avatar
                  size={100}
                  src="/images/user.png"
                  className="border-4 border-white shadow-md"
                />
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <Title level={4} className="mb-0">
                      {session?.fullname || "Student Name"}
                    </Title>
                    <Tag color="blue" className="text-sm">
                      {session?.role || "Student"}
                    </Tag>
                  </div>
                  <Text className="text-gray-500 block mt-1">
                    {session?.email}
                  </Text>
                  <Text className="text-gray-500 block">{session?.mobile}</Text>
                </div>

                <Button
                  type="primary"
                  icon={<Edit2 size={18} />}
                  size="large"
                  className="mt-4 sm:mt-0"
                  onClick={EditProfile}
                >
                  Edit Profile
                </Button>
              </div>
            </Card>

            <Drawer
              onClose={onClose}
              open={open}
              title="Edit Profile"
              width={450}
              placement="left"
              extra={
                <Space>
                  <Button onClick={onClose}>Cancel</Button>
                 
                </Space>
              }
            >
              <div className="flex items-center flex-col">
                <img src="/images/user.png" className="w-20 h-20" />
                <button>Upload New Photo</button>
              </div>

              <Form form={form} layout="vertical" className="mt-5!" onFinish={updateProfile}>
                <Form.Item label="Full Nmae" name="fullname">
                  <Input type="text" placeholder="Write a new Fullname..." />
                </Form.Item>

                <Form.Item label="Email address" name="email">
                  <Input type="text" placeholder="Write a new email..." />
                </Form.Item>

                <Form.Item label="Mobile Number" name="mobile">
                  <Input
                    type="text"
                    placeholder="Write a new Mobile Number..."
                  />
                </Form.Item>

                <Form.Item label="Role" name="role">
                  <Select
                    placeholder="Select your role"
                    size="large"
                    className="w-full"
                    disabled
                  >
                    <Option value="student">Student (I want to learn)</Option>
                    <Option value="teacher">Teacher (I want to teach)</Option>
                  </Select>
                </Form.Item>

                 <Button type="primary" onClick={onClose} htmlType="submit">
                    Submit
                  </Button>
              </Form>
            </Drawer>

            {/* Personal Information */}
            <Card
              className="mb-8 shadow-sm"
              title={<Title level={4}>Personal Information</Title>}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {personalInfo.map((item, index) => (
                  <div key={index} className="flex flex-col">
                    <Text type="secondary" className="text-sm font-medium">
                      {item.label}
                    </Text>
                    <Text className="text-base font-medium text-gray-800 mt-1">
                      {item.value}
                    </Text>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card
              className="shadow-sm"
              title={<Title level={4}>Recent Activity</Title>}
            >
              <div className="space-y-5">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      {activity.icon}
                    </div>
                    <div>
                      <Text className="text-gray-700 font-medium">
                        {activity.text}
                      </Text>
                      <Text type="secondary" className="text-xs block mt-0.5">
                        2 days ago
                      </Text>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
