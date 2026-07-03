import React, { useContext, useState } from "react";
import { Button, Drawer } from "antd";
import { Menu, X } from "lucide-react";
import Context from "../../../Context";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { session } = useContext(Context);

  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const navLinks = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Find Tutors",
      href: "/find-tutors",
    },
    {
      title: "How It Works",
      href: "/howitworks",
    },
    {
      title: "About Us",
      href: "/about-us",
    },
    {
      title: "Contact",
      href: "contact-us",
    },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="h-20 flex justify-between items-center">

            {/* Logo */}

            <div className="flex items-center gap-3 cursor-pointer">

              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">

                T

              </div>

              <h1 className="text-2xl font-bold">

                Tutor
                <span className="text-blue-600">
                  Pro
                </span>

              </h1>

            </div>

            {/* Desktop Menu */}

            <div className="hidden lg:flex items-center gap-2">

              {navLinks.map((item) => (

                <a
                  key={item.title}
                  href={item.href}
                  className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  {item.title}
                </a>

              ))}

            </div>

            {/* Desktop Right */}

            <div className="hidden lg:flex items-center gap-4">

              {session ? (

                <img
                  src="/images/user.png"
                  className="w-11 h-11 rounded-full border-2 border-blue-100 object-cover cursor-pointer"
                />

              ) : (

                <>
                <Link to="/login">
                   <Button size="large">
                    Login
                  </Button>
                </Link>
                 

              <Link to="/signup">
                   <Button
                    type="primary"
                    size="large"
                    className="bg-blue-600!"
                  >
                    Get Started
                  </Button>
              </Link>
                  
                </>

              )}

            </div>

            {/* Mobile Menu */}

            <button
              onClick={showDrawer}
              className="lg:hidden"
            >

              <Menu size={30} />

            </button>

          </div>

        </div>

                    {/* Mobile Drawer */}

            <Drawer
              placement="right"
              open={open}
              onClose={onClose}
              width={300}
              closable={false}
            >

              {/* Drawer Header */}

              <div className="flex items-center justify-between mb-8">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">

                    T

                  </div>

                  <h2 className="text-2xl font-bold">

                    Tutor
                    <span className="text-blue-600">
                      Pro
                    </span>

                  </h2>

                </div>

                <button onClick={onClose}>

                  <X size={26} />

                </button>

              </div>

              {/* Navigation */}

              <div className="flex flex-col gap-2">

                {navLinks.map((item) => (

                  <a
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                  >

                    {item.title}

                  </a>

                ))}

              </div>

              {/* Bottom Buttons */}

              <div className="mt-10">

                {session ? (

                  <div className="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">

                    <img
                      src="/images/user.png"
                      alt="User"
                      className="w-12 h-12 rounded-full object-cover"
                    />

                    <div>

                      <h3 className="font-semibold">

                        {session?.fullname}

                      </h3>

                      <p className="text-sm text-gray-500">

                        {session?.role}

                      </p>

                    </div>

                  </div>

                ) : (

                  <div className="flex flex-col gap-4">

                    <Button
                      size="large"
                      block
                    >
                      Login
                    </Button>

                    <Button
                      type="primary"
                      size="large"
                      block
                      className="bg-blue-600!"
                    >
                      Get Started
                    </Button>

                  </div>

                )}

              </div>

            </Drawer>

          </nav>

        </>
      );
    };

export default Navbar;