import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerSections = [
    {
      title: "About",
      links: [
        { name: "Who we are", path: "/about" },
        { name: "History", path: "/history" },
        { name: "Vision", path: "/vision" },
      ],
    },
    {
      title: "Programs",
      links: [
        { name: "Scholarships", path: "/scholarship/banee" },
        { name: "RAHBAR Coaching", path: "/projects/coaching" },
        { name: "Awards", path: "/awards" },
      ],
    },
    {
      title: "Get Involved",
      links: [
        { name: "Donate", path: "/donate" },
        { name: "Volunteer", path: "/volunteer" },
        { name: "Chapters", path: "/chapters" },
      ],
    },
    {
      title: "Latest News",
      links: [
        { name: "Global Meets", path: "/news/global" },
        { name: "Local Events", path: "/news/local" },
        { name: "Press", path: "/press" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Downloads", path: "/resources/downloads" },
        { name: "Media Gallery", path: "/gallery" },
        { name: "FAQs", path: "/faqs" },
      ],
    },
    {
      title: "Connect",
      links: [
        { name: "Contact Us", path: "/contact" },
        { name: "Facebook", path: "https://facebook.com" },
        { name: "Twitter", path: "https://twitter.com" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-green-700">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
        {footerSections.map((section, index) => (
          <div key={index}>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider text-sm">
              {section.title}
            </h4>
            <ul className="space-y-3 text-sm">
              {section.links.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="hover:text-green-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 mt-12 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Bihar Anjuman. All rights
            reserved.
          </p>

          {/* Login and Admin Section */}
          <div className="flex items-center gap-6">
            <Link
              to="/login"
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-yellow-500 flex items-center gap-2 border border-gray-700 px-4 py-1.5 rounded-full transition"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
