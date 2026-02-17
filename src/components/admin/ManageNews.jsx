import React, { useState, useCallback } from "react";
import { MdNewspaper, MdAdd, MdStars } from "react-icons/md";
import DataTable from "./DataTable";
import NewsModal from "./modals/NewsModal";
import ViewNewsModal from "./modals/ViewNewsModal";

const ManageNews = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const [newsRecords, setNewsRecords] = useState([
    {
      id: 1,
      title: "Scholarship Awardees 2026",
      status: "published",
      date: "2026-02-17",
      isTopNews: true,
      content: "The following students have been selected...",
      image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=300",
    },
    {
      id: 2,
      title: "Annual Education Conference Held in Patna",
      status: "published",
      date: "2026-02-16",
      isTopNews: false,
      content: "Educators gathered to discuss modern learning systems.",
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300",
    },
    {
      id: 3,
      title: "New Library افتتاح at City Campus",
      status: "published",
      date: "2026-02-15",
      isTopNews: true,
      content: "A modern digital library has been inaugurated.",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300",
    },
    {
      id: 4,
      title: "Students Win National Science Competition",
      status: "draft",
      date: "2026-02-14",
      isTopNews: false,
      content: "Team secured first position among 200 schools.",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300",
    },
    {
      id: 5,
      title: "Community Health Camp Organized",
      status: "published",
      date: "2026-02-13",
      isTopNews: false,
      content: "Free medical checkups were provided to residents.",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?w=300",
    },
    {
      id: 6,
      title: "Digital Skills Workshop for Youth",
      status: "published",
      date: "2026-02-12",
      isTopNews: true,
      content: "Students learned web development and AI basics.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300",
    },
    {
      id: 7,
      title: "Sports Day Celebration Highlights",
      status: "published",
      date: "2026-02-11",
      isTopNews: false,
      content: "Annual sports day concluded with exciting matches.",
      image:
        "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300",
    },
    {
      id: 8,
      title: "New Scholarship Program Announced",
      status: "draft",
      date: "2026-02-10",
      isTopNews: false,
      content: "Financial assistance expanded for higher education.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300",
    },
    {
      id: 9,
      title: "Teachers Training Session Completed",
      status: "published",
      date: "2026-02-09",
      isTopNews: false,
      content: "Training focused on digital classroom strategies.",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300",
    },
    {
      id: 10,
      title: "Cultural Fest 2026 Announced",
      status: "published",
      date: "2026-02-08",
      isTopNews: true,
      content: "Music, art, and drama competitions scheduled.",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300",
    },
    {
      id: 11,
      title: "Alumni Meet Strengthens Network",
      status: "published",
      date: "2026-02-07",
      isTopNews: false,
      content: "Former students shared career guidance sessions.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300",
    },
  ]);

  const columns = [
    {
      header: "Ref ID",
      render: (row, index) => (
        <span className="font-mono text-gray-400 font-bold">
          {String(index + 1).padStart(3, "0")}
        </span>
      ),
    },
    {
      header: "Headline",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-gray-900 uppercase tracking-tight">
            {row.title}
          </span>
          {row.isTopNews && (
            <span className="text-[9px] text-amber-600 font-bold flex items-center gap-1 uppercase tracking-tighter">
              <MdStars size={12} /> Featured Priority
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Release Date",
      render: (row) => (
        <span className="text-gray-600 font-medium">{row.date}</span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1 text-[9px] font-bold uppercase border ${
            row.status === "published"
              ? "border-green-600 text-green-700 bg-green-50/50"
              : "border-gray-300 text-gray-400 bg-gray-50"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const handleSave = (data) => {
    if (selectedNews) {
      setNewsRecords((prev) =>
        prev.map((item) =>
          item.id === selectedNews.id ? { ...data, id: item.id } : item,
        ),
      );
    } else {
      setNewsRecords((prev) => [
        {
          ...data,
          id: Date.now(),
          date: new Date().toISOString().split("T")[0],
        },
        ...prev,
      ]);
    }
    setIsModalOpen(false);
  };

  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      // 1. Filter data based on search or status (if applicable)
      let filtered = newsRecords.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) &&
          (filter === "all" || item.status === filter),
      );

      // 2. Calculate start and end indices for pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;

      // 3. Slice the data to only return the "current page" records
      const paginatedItems = filtered.slice(startIndex, endIndex);

      return {
        items: paginatedItems,
        total: filtered.length,
      };
    },
    [newsRecords],
  );

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      {/* CORPORATE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-green-700 mb-1">
            <MdNewspaper size={40} />
            <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              News Management
            </h4>
          </div>
        </div>

        <button
          onClick={() => {
            setSelectedNews(null);
            setIsModalOpen(true);
          }}
          className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
        >
          <MdAdd size={20} /> Create News
        </button>
      </div>

      {/* TABLE CONTAINER */}
      <div className="border border-gray-200 shadow-sm">
        <DataTable
          columns={columns}
          fetchData={handleFetch}
          onView={(row) => {
            setSelectedNews(row);
            setIsViewOpen(true);
          }}
          onEdit={(row) => {
            setSelectedNews(row);
            setIsModalOpen(true);
          }}
          onDelete={(row) =>
            setNewsRecords((prev) => prev.filter((n) => n.id !== row.id))
          }
        />
      </div>

      <NewsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedNews}
        onSave={handleSave}
      />

      <ViewNewsModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        data={selectedNews}
      />
    </div>
  );
};

export default ManageNews;
