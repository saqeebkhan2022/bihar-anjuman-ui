import React, { useState } from "react";
import { Link } from "react-router-dom";

const navData = [
  { title: "Home", path: "/", type: "link" },
  {
    title: "About",
    type: "dropdown",
    links: [
      { name: "Bihar Anjuman", path: "/about/ba" },
      { name: "Objectives", path: "/about/objectives" },
      { name: "Rahbar-NGO", path: "/about/rahbar" },
      { name: "Chapters", path: "/about/chapters" },
      { name: "BAJEE", path: "/about/bajee" },
      { name: "BASIL", path: "/about/basil" },
    ],
  },
  {
    title: "BaKhabar",
    type: "dropdown",
    links: [
      { name: "Current Issue", path: "/bakhabar/latest" },
      { name: "Call for Articles", path: "/bakhabar/call" },
      { name: "Article Guidelines", path: "/bakhabar/guidelines" },
    ],
  },
  {
    title: "Scholarship",
    type: "dropdown",
    links: [
      { name: "BANEE Scholarship", path: "/scholarship/banee" },
      { name: "More Scholarships", path: "/scholarship/more" },
    ],
  },
  {
    title: "Matrimonial",
    type: "dropdown",
    links: [
      { name: "SABA: View Profiles", path: "/matrimonial/view" },
      { name: "Submit New Entry", path: "/matrimonial/new" },
      { name: "Marriage Articles", path: "/matrimonial/articles" },
    ],
  },
  {
    title: "Projects",
    type: "dropdown",
    links: [
      { name: "Main Projects Page", path: "/projects/all" },
      { name: "RAHBAR-e-Banaat School", path: "/projects/school" },
      { name: "ITI in Districts", path: "/projects/iti" },
      { name: "Coaching Centres", path: "/projects/coaching" },
    ],
  },
  {
    title: "Resources",
    type: "dropdown",
    links: [
      { name: "Islamic Resources", path: "/resources/islamic" },
      { name: "Educational Resources", path: "/resources/education" },
      { name: "Job Hunt", path: "/resources/jobs" },
      { name: "Anti-Dowry", path: "/resources/anti-dowry" },
    ],
  },
  {
    title: "Lend a Hand",
    type: "dropdown",
    links: [
      { name: "Islamic Resources", path: "/resources/islamic" },
      { name: "Educational Resources", path: "/resources/education" },
      { name: "Job Hunt", path: "/resources/jobs" },
      { name: "Anti-Dowry", path: "/resources/anti-dowry" },
    ],
  },
  { title: "Video Library", path: "/videos", type: "link" },
];

const Navbar = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState(null);

  return (
    <>
      <nav className="bg-green-700 text-white sticky top-0 z-[100] shadow-2xl font-sans">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Section */}
            <Link to="/" className="flex-shrink-0 group">
              <h1 className="text-xl md:text-2xl font-black leading-none group-hover:text-yellow-400 transition">
                BIHAR ANJUMAN
              </h1>
              <p className="text-[9px] uppercase tracking-widest text-green-200">
                Education • Employment • Empowerment
              </p>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1 h-full">
              {navData.map((item, idx) => (
                <div
                  key={idx}
                  className="relative group h-full flex items-center"
                >
                  {item.type === "link" ? (
                    <Link
                      to={item.path}
                      className="px-3 py-2 rounded-md text-sm font-semibold hover:bg-green-600 transition"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <>
                      <button className="px-3 py-2 rounded-md text-sm font-semibold hover:bg-green-600 flex items-center gap-1 transition">
                        {item.title} <span className="text-[10px]">▼</span>
                      </button>
                      {/* Mega Dropdown */}
                      <div className="absolute top-[80px] left-0 min-w-[220px] bg-white text-gray-800 shadow-2xl rounded-b-md opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:top-[70px] transition-all duration-300 border-t-4 border-yellow-500">
                        <div className="py-2">
                          {item.links.map((sub, sIdx) => (
                            <Link
                              key={sIdx}
                              to={sub.path}
                              className="block px-6 py-3 text-sm hover:bg-green-50 hover:text-green-700 border-b border-gray-50 last:border-0 font-medium"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Burger Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-green-600 rounded-lg"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 z-[200] transition-opacity duration-300 ${isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-[201] transform transition-transform duration-300 shadow-2xl ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 bg-green-700 text-white flex justify-between items-center">
          <span className="font-bold tracking-tight text-lg">Menu</span>
          <button onClick={() => setSidebarOpen(false)} className="text-3xl">
            &times;
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-80px)] py-4">
          {navData.map((item, idx) => (
            <div key={idx} className="px-4">
              {item.type === "link" ? (
                <Link
                  to={item.path}
                  className="block py-3 text-gray-800 font-semibold border-b border-gray-100"
                  onClick={() => setSidebarOpen(false)}
                >
                  {item.title}
                </Link>
              ) : (
                <div className="border-b border-gray-100">
                  <button
                    onClick={() =>
                      setOpenMobileSub(openMobileSub === idx ? null : idx)
                    }
                    className="w-full flex justify-between items-center py-3 text-gray-800 font-semibold"
                  >
                    {item.title}
                    <span
                      className={`transition-transform ${openMobileSub === idx ? "rotate-180" : ""}`}
                    >
                      ▼
                    </span>
                  </button>
                  <div
                    className={`${openMobileSub === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all duration-300 bg-gray-50`}
                  >
                    {item.links.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        to={sub.path}
                        className="block py-3 pl-6 text-sm text-gray-600 hover:text-green-700 border-b border-gray-200 last:border-0"
                        onClick={() => setSidebarOpen(false)}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
