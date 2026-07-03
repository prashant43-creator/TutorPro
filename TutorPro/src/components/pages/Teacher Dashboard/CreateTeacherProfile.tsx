import {
  ArrowRightOutlined,
  LockOutlined,
  RightCircleOutlined,
} from "@ant-design/icons";
import { Button, Checkbox, Form, Input } from "antd";
import HttpInterceptor from "../../../lib/HttpInterceptor";

const CreateTeacherProfile = () => {

  const [form] = Form.useForm()
  const availableSlotsOptions = ["Morning", "Afternoon", "Evening", "Night"];

  const CreateTeacherProfile = async (values: any) => {
    try {
      const { data } = await HttpInterceptor.post("/teacher/profile", values);

      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  const data = [
    {
      icon: <RightCircleOutlined />,
      text: "Students can discover and connect with you",
    },
    {
      icon: <RightCircleOutlined />,
      text: "Institutions can invite you for opportunities.",
    },
    {
      icon: <RightCircleOutlined />,
      text: "Build your professional identity",
    },
  ];

  return (
    <div className="bg-slate-100 min-h-screen flex justify-center items-center w-full p-4 md:p-10">
      <div className="bg-white w-full max-w-5xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 rounded-2xl shadow-xl border border-slate-400">
        {/* Left Section - Form */}
        <div className="flex flex-col justify-between">
          <div className="space-y-2">
            <h1 className="font-bold text-3xl text-slate-800 tracking-tight">
              Create Your Teacher Profile
            </h1>
            <p className="text-slate-500 text-sm">
              Tell us more about yourself to help students and institutions know
              you better.
            </p>
          </div>

          <Form
            form={form}
            layout="vertical"
            className="mt-6!"
            requiredMark={true}
            onFinish={CreateTeacherProfile}
          >
            <Form.Item
              label={
                <span className="font-semibold! text-slate-700!">
                  SUBJECTS YOU TEACH
                </span>
              }
              name="subject"
            >
              <Input
                type="text"
                placeholder="e.g., English, Hindi, Coding specific language"
                size="large"
                className="rounded-lg border-4 border-gray-500!"
              />
            </Form.Item>

            {/* Grid for Numbers for layout clean-up */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Form.Item
                label={
                  <span className="font-semibold text-slate-700!">
                    YEARS OF EXPERIENCE
                  </span>
                }
                name="experience"
              >
                <Input
                  type="number"
                  placeholder="2"
                  size="large"
                  className="rounded-lg border-4 border-gray-500!"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-semibold text-slate-700">
                    HOURLY RATE (₹)
                  </span>
                }
                name="price"
              >
                <Input
                  type="number"
                  placeholder="500"
                  size="large"
                  className="rounded-lg border-4 border-gray-500!"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-semibold text-slate-700">
                    Language
                  </span>
                }
                name="language"
              >
                <Input
                  type="text"
                  placeholder="e.g english,hindi"
                  size="large"
                  className="rounded-lg border-4 border-gray-500!"
                />
              </Form.Item>
            </div>

            <Form.Item
              label={
                <span className="font-semibold text-slate-700!">
                  CHOOSE AVAILABLE SLOTS
                </span>
              }
              name="availableSlots"
            >
              <Checkbox.Group
                options={availableSlotsOptions}
                className="w-full "
              />
            </Form.Item>

            {/* CHANGE 3: Button ko full-width or custom responsive kiya padding badha kar */}
            <div className="text-end">
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                className="mt-2 bg-blue-900! hover:bg-blue-700 font-semibold rounded-lg h-11 shadow-md flex items-center justify-center gap-2 text-end!"
              >
                Save Info <ArrowRightOutlined />
              </Button>
            </div>
          </Form>
        </div>

        {/* Right Section - Benefits Info Card */}
        {/* CHANGE 4: Green-200 ko Slate-50 background se replace kiya aur borders ko soft look diya */}
        <div className="bg-slate-50 border border-slate-200/60 p-6 md:p-8 rounded-2xl flex flex-col justify-between items-center">
          <div className="flex flex-col items-center w-full">
            <div className="mb-6">
              {/* Image border adjustments for cleaner display */}
              <img
                src="/images/user.png"
                alt="User Avatar"
                className="w-24 h-24 rounded-full bg-white border-2 border-slate-200 p-2 shadow-sm object-contain"
              />
            </div>

            <div className="w-full">
              <h2 className="font-bold text-xl text-slate-800 text-center mb-4">
                Why create a profile?
              </h2>

              <div className="space-y-4">
                {data.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm"
                  >
                    {/* Blue text matching the main action button theme */}
                    <span className="text-blue-600 text-lg mt-0.5">
                      {" "}
                      {item.icon}{" "}
                    </span>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CHANGE 5: Bottom Security Tip ko soft info banner color (slate/blue mix) diya taaki chubh na jaye ankho ko */}
          <div className="mt-6 bg-blue-50/80 border border-blue-100 p-4 rounded-xl flex items-start gap-3 w-full">
            <span className="text-blue-600 text-lg mt-0.5">
              {" "}
              <LockOutlined />{" "}
            </span>
            <p className="text-blue-800 font-medium text-xs leading-relaxed">
              Your Information is safe with us and will never be shared without
              your permission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTeacherProfile;
