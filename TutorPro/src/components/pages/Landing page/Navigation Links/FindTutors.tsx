import React, { useEffect, useState } from "react";
import {
  Card,
  Input,
  Select,
  Slider,
  Checkbox,
  Rate,
  Button,
} from "antd";
import {
  Search,
  Filter,
  BookOpen,
  IndianRupee,
  Clock,
} from "lucide-react";
import Navbar from "../Navbar";
import FooterSection from "../FooterSection";

const { Search: SearchInput } = Input;
const { Option } = Select;

const FindTutor = () => {

  const [priceRange, setPriceRange] = useState([200, 1000]);

  return (
    <div className="bg-slate-50 min-h-screen">

      <Navbar />

      {/* ================= Hero ================= */}

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">

                Find Your Tutor

              </span>

              <h1 className="mt-6 text-4xl md:text-5xl font-bold text-white leading-tight">

                Find the Perfect Tutor
                <br />

                For Your Learning

              </h1>

              <p className="mt-5 text-blue-100 text-lg leading-8">

                Browse hundreds of verified tutors based on
                subject, experience, pricing and availability.

              </p>

            </div>

            <div className="flex justify-center">

              <img
                src="/images/calender.png"
                className="w-full max-w-md"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ================= Search ================= */}

      <section className="py-10">

        <div className="max-w-7xl mx-auto px-5">

          <SearchInput
            placeholder="Search by Tutor Name or Subject..."
            allowClear
            size="large"
          />

        </div>

      </section>

      {/* ================= Layout ================= */}

      <section className="pb-20">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid lg:grid-cols-4 gap-8">

            {/* ================= Filters ================= */}

            <Card
              className="rounded-3xl h-fit sticky top-24 hidden lg:block"
              title="Filters"
            >

              {/* Subject */}

              <div className="mb-6">

                <label className="font-semibold">

                  Subject

                </label>

                <Select
                  className="w-full mt-2"
                  placeholder="Select Subject"
                >

                  <Option value="Math">Mathematics</Option>

                  <Option value="Science">Science</Option>

                  <Option value="English">English</Option>

                  <Option value="Marathi">Marathi</Option>

                  <Option value="Computer">
                    Computer
                  </Option>

                </Select>

              </div>

              {/* Experience */}

              <div className="mb-6">

                <label className="font-semibold">

                  Experience

                </label>

                <Select
                  className="w-full mt-2"
                  placeholder="Select Experience"
                >

                  <Option>1+ Years</Option>

                  <Option>3+ Years</Option>

                  <Option>5+ Years</Option>

                  <Option>10+ Years</Option>

                </Select>

              </div>

              {/* Price */}

              <div className="mb-6">

                <label className="font-semibold">

                  Hourly Price

                </label>

                <Slider
                  range
                  value={priceRange}
                  onChange={(value: any) => setPriceRange(value)}
                  min={200}
                  max={1000}
                />

                <div className="flex justify-between text-sm text-gray-500">

                  <span>

                    ₹{priceRange[0]}

                  </span>

                  <span>

                    ₹{priceRange[1]}

                  </span>

                </div>

              </div>

              {/* Slots */}

              <div className="mb-6">

                <label className="font-semibold">

                  Available Slot

                </label>

                <div className="mt-3 flex flex-col gap-2">

                  <Checkbox>Morning</Checkbox>

                  <Checkbox>Afternoon</Checkbox>

                  <Checkbox>Evening</Checkbox>

                  <Checkbox>Night</Checkbox>

                </div>

              </div>

                            {/* Rating */}

              <div className="mb-6">

                <label className="font-semibold">
                  Rating
                </label>

                <div className="mt-3">

                  <Rate allowHalf defaultValue={4} />

                </div>

              </div>

              {/* Language */}

              <div className="mb-6">

                <label className="font-semibold">
                  Language
                </label>

                <Select
                  className="w-full mt-2"
                  placeholder="Select Language"
                >

                  <Option value="English">English</Option>

                  <Option value="Marathi">Marathi</Option>

                  <Option value="Hindi">Hindi</Option>

                </Select>

              </div>

              {/* Buttons */}

              <div className="flex flex-col gap-3">

                <Button
                  type="primary"
                  size="large"
                  block
                >
                  Apply Filters
                </Button>

                <Button
                  size="large"
                  block
                >
                  Reset
                </Button>

              </div>

            </Card>

            {/* ================= Tutor List ================= */}

            <div className="lg:col-span-3">

              <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">

                {[1, 2, 3, 4].map((item) => (

                  <Card
                    key={item}
                    className="rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >

                    <div className="flex gap-5">

                      <img
                        src="/images/user.png"
                        className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                      />

                      <div className="flex-1">

                        <div className="flex justify-between items-start">

                          <div>

                            <h2 className="text-xl font-bold">

                              Rahul Sharma

                            </h2>

                            <p className="text-gray-500">

                              Mathematics Tutor

                            </p>

                          </div>

                          <Rate
                            disabled
                            defaultValue={5}
                            className="text-sm"
                          />

                        </div>

                        {/* Details */}

                        <div className="grid grid-cols-2 gap-4 mt-5 text-sm">

                          <div className="flex items-center gap-2">

                            <BookOpen
                              size={16}
                              className="text-blue-600"
                            />

                            5 Years

                          </div>

                          <div className="flex items-center gap-2">

                            <IndianRupee
                              size={16}
                              className="text-green-600"
                            />

                            ₹500/hr

                          </div>

                          <div className="flex items-center gap-2">

                            <Clock
                              size={16}
                              className="text-orange-600"
                            />

                            Morning

                          </div>

                          <div>

                            Marathi

                          </div>

                        </div>

                        <Button
                          type="primary"
                          className="mt-6 w-full"
                        >

                          View Profile

                        </Button>

                      </div>

                    </div>

                  </Card>

                ))}

              </div>

              {/* Pagination */}

              <div className="flex justify-center mt-12">

                <Button>
                  Previous
                </Button>

                <Button
                  type="primary"
                  className="mx-3"
                >
                  1
                </Button>

                <Button>
                  2
                </Button>

                <Button className="ml-3">
                  Next
                </Button>

              </div>

            </div>

          </div>

        </div>

      </section>

      <FooterSection />

    </div>
  );
};

export default FindTutor;