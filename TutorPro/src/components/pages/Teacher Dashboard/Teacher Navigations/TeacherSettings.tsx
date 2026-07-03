import  { useContext, useState } from "react";

import Sidebar from "../../Sidebar";
import {
  Button,
  Card,
  Drawer,
  Form,
  Input,
  message,
  Select,
  Space,
  Switch,
  Typography,
  Divider,
} from "antd";
import { Edit2, Moon, Globe, LogOut, MoveRight } from "lucide-react";
import Context from "../../../../Context";
import HttpInterceptor from "../../../../lib/HttpInterceptor";
import Header from "../../Student Dashboard/Header";


const {Text } = Typography;
const { Option } = Select;

const TeacherSettings = () => {
  const { session, setSession } = useContext(Context);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");

  const [form] = Form.useForm();

  const personalInfo = [
    {
      label: "Full Name",
      value: session?.fullname || "N/A",
      icon: <MoveRight />
    },
    {
      label: "Email",
      value: session?.email || "N/A",
       icon: <MoveRight />
    },
    {
      label: "Mobile",
      value: session?.mobile || "N/A",
       icon: <MoveRight />
    },
    {
      label: "Role",
      value: session?.role || "Student",
       icon: <MoveRight />
    },
    {
      label: "Joined On",
      value: "25 June 2026",
       icon: <MoveRight />
    },
  ];

  const EditProfile = () => {
    form.setFieldsValue({
      fullname: session?.fullname,
      email: session?.email,
      mobile: session?.mobile,
      role: session?.role,
    });

    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const updateProfile = async (values: any) => {
    try {
      await HttpInterceptor.put("/teacher/profile/update", values);

      const { data } = await HttpInterceptor.get("/auth/session");

      setSession(data);

      message.success("Profile Updated Successfully");

      setOpen(false);
    } catch (err) {
      console.log(err);

      message.error("Unable to update profile");
    }
  };

  

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* Sidebar */}

      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content */}

      <div className="flex-1 flex flex-col overflow-hidden">

        <Header  setMobileMenuOpen={setMobileMenuOpen} />

        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">

          <div className="max-w-5xl mx-auto space-y-6">

            {/* Header */}

            <Card className="rounded-3xl shadow-sm border-0">

              <div className="flex  lg:flex-row justify-between items-center gap-6">

                <div>

                  <h1 className="text-4xl font-medium text-gray-700">Settings</h1>

                  <Text className="text-gray-500!">
                    Manage your account preferences.
                  </Text>

                </div>

                <img
                  src="/images/calender.png"
                  className="w-44 lg:w-56"
                />

              </div>

            </Card>

            {/* Personal Information */}

            <Card
              
            >

                <div className="mb-3">
                    <h1 
              className="p-1 text-center rounded w-full shadow-sm text-2xl font-medium text-gray-700 border border-gray-500">Personal Information</h1>
                </div>

              <div className="space-y-5 mt-5 bg-gray-400/20 p-4">

                {personalInfo.map((item) => (

                  <div
                    key={item.label}
                    className="grid grid-cols-3"
                  >

                    <h1 className="font-bold text-slate-600 ">
                      {item.label}
                    </h1>

                    <div className="text-blue-300">
                        {item.icon}
                    </div>

                    <p className="font-semibold text-gray-700">
                      {item.value}
                    </p>

                  </div>

                ))}

              </div>

              <div className="flex justify-end mt-6">

                <Button
                  type="primary"
                  icon={<Edit2 size={16} />}
                  size="large"
                  onClick={EditProfile}
                >
                  Edit Profile
                </Button>

              </div>

            </Card>

            {/* Appearance */}

            <Card
              title="Appearance"
              className="rounded-3xl shadow-sm border-0"
            >

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <Moon size={20} />

                  <div>

                    <h1 className="font-semibold">
                      Dark Mode
                    </h1>

                    <p className="text-gray-500 text-sm">
                      Switch between light and dark theme.
                    </p>

                  </div>

                </div>

                <Switch
                  checked={darkMode}
                  onChange={(checked) => {
                    setDarkMode(checked);

                    message.info(
                      checked
                        ? "Dark Mode Coming Soon"
                        : "Light Mode Enabled"
                    );
                  }}
                />

              </div>

            </Card>

            {/* Language */}

            <Card
              title="Language"
              className="rounded-3xl shadow-sm border-0"
            >

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                <div className="flex items-center gap-3">

                  <Globe size={20} />

                  <div>

                    <h1 className="font-semibold">
                      Preferred Language
                    </h1>

                    <p className="text-gray-500 text-sm">
                      Select your preferred language.
                    </p>

                  </div>

                </div>

                <Select
                  value={language}
                  className="w-full md:w-56"
                  onChange={(value) => {
                    setLanguage(value);

                    message.success(
                      `${value} selected`
                    );
                  }}
                >
                  <Option value="English">
                    English
                  </Option>

                  <Option value="Marathi">
                    Marathi
                  </Option>
                                  </Select>

              </div>

            </Card>

            {/* Account */}


              <div className="flex justify-end">

    

                <Button
                  danger
                  size="large"
                  type="primary"
                  icon={<LogOut size={18} />}
                >
                  Logout
                </Button>

              </div>

        

          </div>

        </div>

      </div>

      {/* Drawer */}

      <Drawer
        title="Edit Profile"
        placement="right"
        width={450}
        open={open}
        onClose={onClose}
        extra={
          <Space>
            <Button onClick={onClose}>
              Cancel
            </Button>
          </Space>
        }
      >

        <div className="flex flex-col items-center mb-8">

          <img
            src="/images/user.png"
            className="w-24 h-24 rounded-full border object-cover"
          />

          <Button
            type="link"
            className="mt-2"
          >
            Upload New Photo
          </Button>

        </div>

        <Divider />

        <Form
          form={form}
          layout="vertical"
          onFinish={updateProfile}
        >

          <Form.Item
            label="Full Name"
            name="fullname"
            rules={[
              {
                required: true,
                message: "Please enter fullname",
              },
            ]}
          >
            <Input
              size="large"
              placeholder="Enter Full Name"
            />
          </Form.Item>

          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              {
                required: true,
                message: "Please enter email",
              },
            ]}
          >
            <Input
              size="large"
              placeholder="Enter Email"
            />
          </Form.Item>

          <Form.Item
            label="Mobile Number"
            name="mobile"
            rules={[
              {
                required: true,
                message: "Please enter mobile number",
              },
            ]}
          >
            <Input
              size="large"
              placeholder="Enter Mobile Number"
            />
          </Form.Item>

          <Form.Item
            label="Role"
            name="role"
          >
            <Select
              disabled
              size="large"
            >
              <Option value="student">
                Student
              </Option>

              <Option value="teacher">
                Teacher
              </Option>
            </Select>
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
          >
            Save Changes
          </Button>

        </Form>

      </Drawer>

    </div>
  );
};

export default TeacherSettings;