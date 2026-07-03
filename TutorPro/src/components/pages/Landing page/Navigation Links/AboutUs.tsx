import React from 'react';
import { Card, Row, Col, Button } from 'antd';
import { 
  TrophyOutlined, 
  GlobalOutlined, 
  HeartOutlined 
} from '@ant-design/icons';
import Navbar from '../Navbar';
import FooterSection from '../FooterSection';

const AboutUs = () => {

  const stats = [
    { number: "500+", label: "Expert Tutors" },
    { number: "15,000+", label: "Happy Students" },
    { number: "40+", label: "Subjects" },
    { number: "98%", label: "Success Rate" },
  ];

  const values = [
    {
      icon: <HeartOutlined className="text-4xl text-red-500" />,
      title: "Student First",
      desc: "Your learning journey and success is our top priority."
    },
    {
      icon: <TrophyOutlined className="text-4xl text-amber-500" />,
      title: "Quality Education",
      desc: "Only verified and experienced tutors on our platform."
    },
    {
      icon: <GlobalOutlined className="text-4xl text-blue-500" />,
      title: "Accessible Learning",
      desc: "High-quality education made affordable and convenient."
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-6 pb-16">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          
          {/* Hero Section */}
          <div className="text-center mb-16 mt-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              About <span className="text-blue-600">TutorConnect</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600">
              Connecting students with the best tutors to make quality education 
              accessible to everyone.
            </p>
          </div>

          {/* Story Section */}
          <Card className="mb-16 shadow-sm p-8 md:p-12">
            <Row gutter={[40, 40]} align="middle">
              <Col xs={24} lg={12}>
                <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
                <div className="space-y-6 text-gray-600 text-[17px] leading-relaxed">
                  <p>
                    Founded in 2025, TutorConnect was born from a simple idea — 
                    every student deserves access to quality education, regardless of their location or background.
                  </p>
                  <p>
                    We believe that the right tutor can transform a student's academic journey. 
                    That's why we carefully vet every tutor and provide a seamless platform for meaningful learning connections.
                  </p>
                </div>
              </Col>
              <Col xs={24} lg={12}>
                <img 
                  src="/images/calender.png" 
                  alt="Our Journey" 
                  className="rounded-2xl shadow-lg w-full object-cover"
                />
              </Col>
            </Row>
          </Card>

          {/* Stats Section */}
          <div className="mb-16">
            <h2 className="text-center text-3xl font-semibold mb-10">Our Impact</h2>
            <Row gutter={[20, 20]}>
              {stats.map((stat, index) => (
                <Col xs={12} md={6} key={index}>
                  <Card className="text-center hover:shadow-md transition-all duration-300 h-full">
                    <div className="text-5xl font-bold text-blue-600 mb-3">
                      {stat.number}
                    </div>
                    <p className="text-gray-600 font-medium text-lg">{stat.label}</p>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

          {/* Our Values */}
          <div className="mb-16">
            <h2 className="text-center text-3xl font-semibold mb-10">Our Values</h2>
            <Row gutter={[24, 24]}>
              {values.map((value, index) => (
                <Col xs={24} md={8} key={index}>
                  <Card hoverable className="h-full text-center p-8 transition-all">
                    <div className="mb-6 flex justify-center">{value.icon}</div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>

          {/* Mission Statement */}
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center p-12 md:p-16 shadow-lg">
            <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
            <p className="max-w-3xl mx-auto text-lg leading-relaxed opacity-95">
              To democratize education by connecting passionate learners with exceptional tutors, 
              creating meaningful learning experiences that last a lifetime.
            </p>
            <Button 
              size="large" 
              className="mt-10 bg-white text-blue-600 hover:bg-gray-100 font-medium px-10"
            >
              Join Our Community
            </Button>
          </Card>

        </div>
      </div>
      <FooterSection />
    </div>
  );
};

export default AboutUs;