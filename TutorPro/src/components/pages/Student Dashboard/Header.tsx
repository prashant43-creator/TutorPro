
import { Badge, Avatar, Dropdown } from "antd";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";

const Header = ({setMobileMenuOpen }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between gap-6">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          {/* Search */}
          <div className="relative flex-1 max-w-2xl">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search for a subject or tutor..."
              
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
    

          <Badge count={0} offset={[-3, 3]} color="#EF4444">
            <button className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600">
              <Bell size={20} />
            </button>
          </Badge>

          <Dropdown
            trigger={["click"]}
            menu={{
              items: [
                {
                  key: "1",
                  label: "Profile",
                },
                {
                  key: "2",
                  label: "Logout",
                },
              ],
            }}
          >
            <div className="flex cursor-pointer items-center gap-2 rounded-xl p-1 transition hover:bg-slate-100">
              <Avatar size={38} src="/images/user.png" />

              <div className="hidden md:block">
                <p className="text-sm font-semibold text-slate-700">Sakshi</p>
                <p className="text-xs text-slate-500">Student</p>
              </div>

              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  );
};

export default Header;
