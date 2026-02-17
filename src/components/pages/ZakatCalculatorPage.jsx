import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MdCalculate,
  MdSecurity,
  MdArrowBack,
  MdHelpOutline,
  MdAccountBalanceWallet,
  MdInfo,
} from "react-icons/md";

const ZakatCalculatorPage = () => {
  // 1. STATE MANAGEMENT
  const [assets, setAssets] = useState({
    cash: "",
    investments: "",
    preciousMetals: "",
    businessNetWorth: "",
    realEstate: "",
    farmingAssets: "",
    jewelry: "",
    livestock: "",
    vehicles: "",
  });

  const [debts, setDebts] = useState("");
  const [totals, setTotals] = useState({ eligible: 0, due: 0 });

  // 2. SCROLL TO TOP ON LOAD
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // 3. CALCULATION LOGIC
  useEffect(() => {
    // Sum up all asset values
    const totalAssets = Object.values(assets).reduce(
      (acc, val) => acc + (Number(val) || 0),
      0,
    );

    // Subtract debts
    const netEligible = totalAssets - (Number(debts) || 0);

    // Apply $2,000 Nisab Threshold logic
    if (netEligible >= 2000) {
      setTotals({
        eligible: netEligible,
        due: netEligible * 0.025, // 2.5%
      });
    } else {
      setTotals({
        eligible: netEligible > 0 ? netEligible : 0,
        due: 0,
      });
    }
  }, [assets, debts]);

  // 4. INPUT HANDLERS
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAssets((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* --- HERO SECTION --- */}
      <div
        className="relative h-[350px] md:h-[450px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
            Zakat <span className="text-green-500">Calculator</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl font-medium leading-relaxed">
            "Take from their wealth a charity by which you purify them and cause
            them increase."
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20 pb-20">
        {/* Navigation Bar */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FORM COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Assets Card */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <MdAccountBalanceWallet className="text-3xl text-green-600" />
                <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tight">
                  Assets Liable for Zakat
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <AssetInput
                  label="Cash on hand (saving or checking)"
                  name="cash"
                  value={assets.cash}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Shares, stocks, & retirement accounts"
                  name="investments"
                  value={assets.investments}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Gold, silver and certificates"
                  name="preciousMetals"
                  value={assets.preciousMetals}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Business net worth (Assets - Liabilites)"
                  name="businessNetWorth"
                  value={assets.businessNetWorth}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Real Estate (Exempting residence)"
                  name="realEstate"
                  value={assets.realEstate}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Industrial & farming assets"
                  name="farmingAssets"
                  value={assets.farmingAssets}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Jewelry (Beyond customary amounts)"
                  name="jewelry"
                  value={assets.jewelry}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Livestock"
                  name="livestock"
                  value={assets.livestock}
                  onChange={handleInputChange}
                />
                <AssetInput
                  label="Net value of motor vehicles"
                  name="vehicles"
                  value={assets.vehicles}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Debts Card */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-black text-red-600 mb-6 uppercase flex items-center gap-2">
                <MdInfo /> Outstanding Debts
              </h3>
              <div className="max-w-md">
                <AssetInput
                  label="Personal loans, mortgages & liabilities"
                  name="debts"
                  value={debts}
                  onChange={(e) => setDebts(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* SIDEBAR SUMMARY */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 bg-black text-white rounded-3xl p-8 shadow-2xl border border-gray-800">
              <h4 className="text-[10px] font-black text-green-500 uppercase tracking-widest mb-8">
                Live Calculation
              </h4>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm opacity-60">
                  <span>Total Liable Assets</span>
                  <span>
                    ₹{(totals.eligible + (Number(debts) || 0)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-red-400">
                  <span>Total Liabilities</span>
                  <span>- ₹{(Number(debts) || 0).toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-gray-800 flex justify-between items-center">
                  <span className="text-xs font-bold text-green-500 uppercase italic">
                    Zakat-Eligible Total
                  </span>
                  <span className="text-2xl font-black">
                    ₹{totals.eligible.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-green-600 rounded-2xl p-6 text-center mb-6 shadow-inner">
                <h2 className="text-[10px] font-black uppercase mb-1">
                  Total Zakah Due
                </h2>
                <p className="text-4xl font-black">
                  ₹
                  {totals.due.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <p className="text-[10px] mt-2 opacity-80 italic">
                  Zakat-Eligible Total x 0.025
                </p>
              </div>

              {totals.eligible < 2000 && totals.eligible > 0 && (
                <div className="p-4 bg-yellow-900/30 border border-yellow-700/50 rounded-xl mb-6">
                  <p className="text-[10px] text-yellow-400 font-bold leading-tight uppercase">
                    * If the amount you owe is less than ₹2000 (Nisab) you do
                    not owe Zakah.
                  </p>
                </div>
              )}

              <button className="w-full bg-[#86efac] text-black font-black py-4 rounded-xl hover:bg-white transition-all transform active:scale-95 uppercase tracking-tighter">
                Fulfill Your Zakat
              </button>
            </div>
          </div>
        </div>

        {/* --- EDUCATIONAL CONTENT SECTION --- */}
        <div className="mt-20 space-y-12">
          {/* Quranic Verse */}
          <div className="bg-green-50 border-l-8 border-green-600 p-10 rounded-r-3xl shadow-sm">
            <blockquote className="text-xl md:text-3xl font-medium text-green-900 italic leading-snug">
              “Zakah expenditures are only for the poor and for the needy and
              for those employed to collect [zakah] and for bringing hearts
              together [for Islam] and for freeing captives [or slaves] and for
              those in debt and for the cause of Allah and for the [stranded]
              traveler – an obligation [imposed] by Allah, and Allah is Knowing
              and Wise”
            </blockquote>
            <p className="mt-6 text-green-700 font-black uppercase tracking-widest text-sm">
              Surah At-Tawbah 9:60
            </p>{" "}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Zakatul Mal */}
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-3xl font-black text-gray-800 mb-6 uppercase tracking-tighter">
                Zakatul Mal
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong>Zakat al-Mal</strong> (commonly called “Zakat“) is due
                  when a person’s wealth reaches the
                  <span className="text-green-700 font-bold">
                    {" "}
                    nisab amount{" "}
                  </span>{" "}
                  and can be paid anytime during the year.
                </p>
                <p>
                  Zakat must be used to directly assist those in need; a few
                  examples are feeding them, clothing them, sheltering them or
                  educating them.
                </p>
                <p className="font-bold text-gray-800 border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-50">
                  Zakat al-Mal is calculated by taking 2.5% of his/her total
                  wealth.
                </p>
              </div>
            </div>

            {/* Zakatul Fitr */}
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-3xl font-black text-gray-800 mb-6 uppercase tracking-tighter">
                Zakatul Fitr
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong>Zakat al-Fitra</strong> is paid by the head of the
                  household for each member of the family, before Eid ul-Fitr
                  prayer. This is also referred as Fitra.
                </p>
                <p>
                  The Prophet Muhammed (PBUH) said: <br />
                  <span className="italic text-gray-400 block mt-2 text-sm">
                    “The fasting of the month of fasting will hang between Earth
                    and Heavens and it will not be raised up to the Divine
                    Presence without paying the Zakat al-Fitr”.
                  </span>
                </p>
                <p>
                  It serves to complete and purify one’s fasts and spread the
                  joy of Eid by fulfilling the needs of the poor and needy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- REUSABLE INPUT SUB-COMPONENT ---
const AssetInput = ({ label, name, value, onChange }) => (
  <div className="flex flex-col gap-1 group">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-focus-within:text-green-600 transition-colors">
      {label}
    </label>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
        ₹
      </span>
      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        placeholder="0.00"
        className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-600 focus:bg-white outline-none transition text-sm text-gray-800 font-semibold"
      />
    </div>
  </div>
);

export default ZakatCalculatorPage;
