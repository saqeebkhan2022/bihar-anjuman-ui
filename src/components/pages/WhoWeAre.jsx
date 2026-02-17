import React from "react";
import { Link } from "react-router-dom";

const WhoWeAre = () => {
  const stats = [
    { label: "Members", value: "50,000+" },
    { label: "Chapters", value: "25+" },
    { label: "Coaching Centers", value: "60+" },
    { label: "Scholarships", value: "5,000+" },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          {/* Image Side with Decorative Element */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-400 rounded-full z-0 opacity-50 animate-pulse"></div>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform hover:rotate-1 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800"
                alt="Bihar Anjuman Community"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-green-700 rounded-2xl -z-10"></div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <h4 className="text-green-700 font-black tracking-widest uppercase text-sm mb-3">
              Established 1999
            </h4>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              A Global Network for{" "}
              <span className="text-green-700">Social Change.</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Bihar Anjuman is a non-political, non-profit organization formed
              by like-minded individuals from Bihar and Jharkhand. We are
              dedicated to the educational and socio-economic upliftment of our
              community.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our mission is simple yet powerful:{" "}
              <strong>Education, Employment, and Empowerment.</strong>
              Through our RAHBAR coaching centers and BANEE scholarships, we
              strive to ensure that no bright mind is left behind due to
              financial constraints.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="px-8 py-4 bg-green-700 text-white font-bold rounded-lg hover:bg-green-800 transition shadow-lg shadow-green-200"
              >
                Read Our History
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border-2 border-green-700 text-green-700 font-bold rounded-lg hover:bg-green-50 transition"
              >
                Join Our Mission
              </Link>
            </div>
          </div>
        </div>

        {/* Impact Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-green-900 rounded-3xl p-10 text-center shadow-2xl shadow-green-100">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <h3 className="text-3xl md:text-4xl font-black text-yellow-400">
                {stat.value}
              </h3>
              <p className="text-green-100 font-bold uppercase tracking-widest text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
