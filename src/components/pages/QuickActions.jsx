import React from "react";
import { Link } from "react-router-dom"; // Import Link
import {
  MdCalculate,
  MdVolunteerActivism,
  MdCardGiftcard,
} from "react-icons/md";

const QuickActions = () => {
  return (
    <div className="bg-green-700 py-6 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-4">
        {/* Zakat Calculator - Now a Route Link */}
        <Link
          to="/zakat-calculator"
          className="flex-1 min-w-[200px] max-w-[300px] bg-black text-white py-4 px-6 rounded-lg font-black uppercase tracking-tighter flex items-center justify-center gap-3 hover:bg-gray-800 transition transform active:scale-95"
        >
          <MdCalculate className="text-2xl text-yellow-500" />
          Zakat Calculator
        </Link>

        {/* Give Zakat */}
        <button className="flex-1 min-w-[200px] max-w-[300px] bg-black text-white py-4 px-6 rounded-lg font-black uppercase tracking-tighter flex items-center justify-center gap-3 hover:bg-gray-800 transition transform active:scale-95">
          <MdVolunteerActivism className="text-2xl text-yellow-500" />
          Give Your Zakat
        </button>

        {/* Give Sadaqah */}
        <button className="flex-1 min-w-[200px] max-w-[300px] bg-black text-white py-4 px-6 rounded-lg font-black uppercase tracking-tighter flex items-center justify-center gap-3 hover:bg-gray-800 transition transform active:scale-95">
          <MdCardGiftcard className="text-2xl text-yellow-500" />
          Give Your Sadaqah
        </button>
      </div>
    </div>
  );
};

export default QuickActions;
