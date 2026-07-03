import React from 'react';
import { Form, Input, Button, Select } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, LockOutlined } from '@ant-design/icons';
import HttpInterceptor from '../lib/HttpInterceptor';


const { Option } = Select;

const Login = () => {
  const [form] = Form.useForm();

  const login = async(values: any) => {
    try{
        const {data} = await HttpInterceptor.post("/auth/login",values)
        console.log(data)
    }
    catch(err)
    {
      console.log(err)
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen  px-4 bg-gradient-to-br from-slate-800 via-indigo-850 to-slate-900">
      {/* Container Card with max width limit for desktop consistency */}
      <div className="w-full max-w-md border border-slate-800/60 p-8 rounded-2xl flex flex-col gap-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        
        <div>
          <h1 className="text-white font-bold text-3xl text-center tracking-tight">Register Now</h1>
          <p className="text-slate-400 text-sm text-center mt-2">Create your account to get started</p>
        </div>

        <Form 
          form={form} 
          className="w-full" 
          layout="vertical" 
          onFinish={login}
          requiredMark={false} // Label se woh default red asterisk (*) hatane ke liye
        >
          
          {/* Email Input */}
          <Form.Item 
            label={<span className="text-slate-300 font-medium">Email ID</span>} 
            name="email"  
            rules={[
              { required: true, message: 'Please input your Email Id!' },
              { type: 'email', message: 'Please enter a valid email address!' }
            ]} 
          >
            <Input prefix={<MailOutlined className="text-slate-500" />} type="email" placeholder="Enter your email address" size="large" className="bg-slate-950! border-slate-800! text-white!" />
          </Form.Item>
          
          {/* Password Input */}
          <Form.Item 
            label={<span className="text-slate-300 font-medium">Password</span>} 
            name="password"  
            rules={[
              { required: true, message: 'Please input your Password!' },
              { min: 6, message: 'Password must be at least 6 characters long!' }
            ]}
          >
            <Input.Password prefix={<LockOutlined className="text-slate-500" />} placeholder="Create a strong password" size="large" className="bg-slate-950! border-slate-800! text-white!" />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item className="mt-8 mb-0">
            <Button 
              type="primary" 
              htmlType="submit" 
              className="w-full h-12 font-semibold text-base bg-indigo-600 hover:bg-indigo-500 border-none rounded-xl shadow-lg shadow-indigo-600/30"
            >
              Create Account
            </Button>
          </Form.Item>
        </Form>
        
        <p className="text-slate-400 text-sm text-center">
          Don't have any account? <span className="text-indigo-400 hover:text-indigo-300 cursor-pointer font-medium transition-colors">Signup</span>
        </p>

      </div>
    </div>
  );
};

export default Login;