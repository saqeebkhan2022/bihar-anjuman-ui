import React from "react";

const Archives = () => {
  const archiveData = [
    {
      id: 1,
      date: "June 2009",
      title: "SABA Matrimonial Launch",
      desc: "Bihar Anjuman launched SABAOnline, an exclusive matrimonial website for the community.",
      tag: "Social",
      icon: "💍",
    },
    {
      id: 2,
      date: "Milestone",
      title: "BA's Job-Info-Centre, Patna",
      desc: "Patna chapter established a JOB INFORMATION CELL to assist youth in finding employment opportunities.",
      tag: "Career",
      icon: "💼",
    },
    {
      id: 3,
      date: "Educational",
      title: "BANEE Centre, Patna",
      desc: "Providing FREE training on computer networks and internet to bridge the digital divide.",
      tag: "Training",
      icon: "💻",
    },
    {
      id: 4,
      date: "Counselling",
      title: "Career & Counselling Centre, Delhi",
      desc: "Coaching classes for admission into Diploma English and XIth Grades of Jamia and AMU.",
      tag: "Coaching",
      icon: "🎓",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 uppercase">
            Archive <span className="text-green-700">& Success Stories</span>
          </h2>
          <div className="h-1 w-24 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-600 font-medium italic">
            Our journey of service and community empowerment through the years.
          </p>
        </div>

        {/* Timeline/Archive List */}
        <div className="space-y-8">
          {archiveData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:shadow-md hover:border-green-200 transition-all group"
            >
              {/* Left Side: Date/Icon */}
              <div className="flex flex-col items-center justify-center bg-green-50 rounded-lg p-4 min-w-[120px] text-center">
                <span className="text-3xl mb-1">{item.icon}</span>
                <span className="text-xs font-black text-green-700 uppercase tracking-tighter">
                  {item.date}
                </span>
              </div>

              {/* Right Side: Content */}
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>

              {/* Action Link */}
              <div className="flex items-center">
                <button className="text-green-700 font-bold text-sm hover:underline whitespace-nowrap">
                  Read More +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Archives;
