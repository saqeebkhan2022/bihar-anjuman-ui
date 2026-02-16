import React from "react";

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600",
      title: "Scholarship Distribution 2025",
      description:
        "Supporting bright minds at the annual BANEE award ceremony in Patna.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?auto=format&fit=crop&w=600",
      title: "RAHBAR Coaching Class",
      description:
        "A glimpse into our daily coaching sessions for underprivileged students.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600",
      title: "Community Health Camp",
      description:
        "Free medical checkups organized by the Muzaffarpur chapter.",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=600",
      title: "Flood Relief Mission",
      description:
        "Volunteers distributing essential kits during the North Bihar floods.",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600",
      title: "Skill Development Workshop",
      description:
        "Youth training program on digital literacy and vocational skills.",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600",
      title: "Global Chapter Meet",
      description:
        "Delegates from UAE and Saudi Arabia chapters at the annual convention.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tight">
            Our <span className="text-green-700">Impact</span> in Pictures
          </h2>
          <div className="h-1 w-20 bg-yellow-500 mx-auto mt-4"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Capturing moments of empowerment, education, and community service
            across Bihar and beyond.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-sm shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-green-900/10 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Text Content Below Image */}
              <div className="pt-6 pb-2">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed italic">
                  "{item.description}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
