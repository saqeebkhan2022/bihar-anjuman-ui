import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const ImpactSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const stats = [
    {
      label:
        "Patients received healthcare services, including dialysis, cataract surgeries, and critical care.",
      value: 129678,
    },
    {
      label:
        "Meals served through feeding programs and seasonal distributions.",
      value: 10000000,
      prefix: "+",
    },
    {
      label:
        "New water wells built, bringing clean water to 250,000+ people annually.",
      value: 86,
    },
    {
      label:
        "Students supported through education and skill development programs.",
      value: 24902,
    },
    {
      label:
        "People received disaster relief, with homes rebuilt, emergency aid & winter relief provided.",
      value: 170000,
    },
    { label: "Orphans supported", value: 2624 },
    {
      label: "Families received Eid clothing and dignity support.",
      value: 3500,
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920')`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center pt-20 pb-12">
        <h2 className="text-4xl md:text-6xl font-black text-green-500 mb-16 uppercase tracking-tight">
          In 2025 Alone
        </h2>

        {/* Top Stats Grid (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.slice(0, 4).map((stat, idx) => (
            <div
              key={idx}
              className="bg-black/60 border border-gray-700 p-8 flex flex-col items-center justify-center min-h-[240px] shadow-2xl transition-transform hover:scale-105"
            >
              <span className="text-5xl font-black text-green-500 mb-4">
                {inView && (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    prefix={stat.prefix}
                  />
                )}
              </span>
              <p className="text-gray-200 text-sm font-medium leading-relaxed uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Middle Stats Grid (3 columns, centered) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {stats.slice(4).map((stat, idx) => (
            <div
              key={idx}
              className="bg-black/60 border border-gray-700 p-8 flex flex-col items-center justify-center min-h-[220px] shadow-2xl transition-transform hover:scale-105"
            >
              <span className="text-5xl font-black text-green-500 mb-4">
                {inView && (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                )}
              </span>
              <p className="text-gray-200 text-sm font-medium leading-relaxed uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 100% Donation Policy Footer (Always at the bottom) */}
      <div className="relative z-10 w-full bg-green-500 py-10 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-4xl md:text-5xl font-black text-white uppercase mb-2">
            100% Donation Policy
          </h3>
          <p className="text-green-950 text-lg md:text-xl font-bold italic">
            Every designated donation goes entirely to the program you choose
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
