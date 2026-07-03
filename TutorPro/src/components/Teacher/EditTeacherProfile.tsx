// EditTeacherProfile.tsx

import React, { useEffect } from "react";
import { Form, Input, InputNumber, Select, Button, Card, message } from "antd";
import { useNavigate } from "react-router-dom";
import HttpInterceptor from "../../lib/HttpInterceptor";

const { Option } = Select;

const EditTeacherProfile = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const { data } = await HttpInterceptor.get(
        "/teacher/profile"
      );

      console.log(data);

      form.setFieldsValue({
        subject: data.subject,
        experience: data.experience,
        price: data.price,
        language: data.language,
        availableSlots: data.availableSlots,
      });

    } catch (error) {
      console.log(error);
      message.error("Failed to fetch profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const onFinish = async (values) => {
    try {

      await HttpInterceptor.put(
        "/teacher/profile/update",
        values
      );

      message.success(
        "Profile updated successfully"
      );

      navigate("/teacher/profile");

    } catch (error) {
      console.log(error);
      message.error("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-3xl mx-auto">

        <Card
          title="Edit Teacher Profile"
          className="rounded-3xl! shadow-sm!"
        >

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
          >

            {/* Subject */}

            <Form.Item
              label="Subject"
              name="subject"
              rules={[
                {
                  required: true,
                  message: "Please enter subject",
                },
              ]}
            >
              <Input placeholder="Enter subject" />
            </Form.Item>

            {/* Experience */}

            <Form.Item
              label="Experience (Years)"
              name="experience"
              rules={[
                {
                  required: true,
                  message: "Please enter experience",
                },
              ]}
            >
              <InputNumber
                className="w-full"
                min={0}
              />
            </Form.Item>

            {/* Price */}

            <Form.Item
              label="Hourly Price"
              name="price"
              rules={[
                {
                  required: true,
                  message: "Please enter price",
                },
              ]}
            >
              <InputNumber
                className="w-full"
                min={0}
              />
            </Form.Item>

            {/* Language */}

            <Form.Item
              label="Language"
              name="language"
              rules={[
                {
                  required: true,
                  message: "Please enter language",
                },
              ]}
            >
              <Input placeholder="English, Marathi..." />
            </Form.Item>

            {/* Available Slots */}

            <Form.Item
              label="Available Slots"
              name="availableSlots"
              rules={[
                {
                  required: true,
                  message: "Please select slots",
                },
              ]}
            >
              <Select
                mode="multiple"
                placeholder="Select available slots"
              >
                <Option value="Morning">
                  Morning
                </Option>

                <Option value="Afternoon">
                  Afternoon
                </Option>

                <Option value="Evening">
                  Evening
                </Option>

                <Option value="Night">
                  Night
                </Option>
              </Select>
            </Form.Item>

            {/* Buttons */}

            <div className="flex gap-4">

              <Button
                onClick={() =>
                  navigate("/teacher/profile")
                }
              >
                Cancel
              </Button>

              <Button
                type="primary"
                htmlType="submit"
              >
                Update Profile
              </Button>

            </div>

          </Form>
        </Card>
      </div>
    </div>
  );
};

export default EditTeacherProfile;