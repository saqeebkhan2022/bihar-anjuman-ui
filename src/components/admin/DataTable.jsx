import React, { useState, useEffect } from "react";
import {
  MdEdit,
  MdDelete,
  MdVisibility,
  MdSearch,
  MdChevronLeft,
  MdChevronRight,
  MdFilterList,
  MdInbox,
  MdFormatListNumbered,
} from "react-icons/md";

const DataTable = ({ columns = [], fetchData, onEdit, onDelete, onView }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (fetchData) {
      loadTableData();
    }
  }, [page, search, filter, limit, fetchData]);

  const loadTableData = async () => {
    setLoading(true);
    try {
      const response = await fetchData({ page, limit, search, filter });
      setData(response?.items || []);
      setTotal(response?.total || 0);
    } catch (error) {
      console.error("Data Fetch Error:", error);
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(0, Math.ceil(total / limit)) || 0;

  return (
    <div className="bg-white border border-gray-300 shadow-none font-sans flex flex-col h-full">
      {/* 1. TOOLBAR */}
      <div className="p-4 flex flex-col lg:flex-row justify-between items-center gap-4 bg-gray-50 border-b border-gray-300 z-10">
        <div className="relative w-full lg:w-80 group">
          <MdSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder="Search records..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-none outline-none focus:border-black transition-all text-sm font-medium"
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          {/* LIMIT SELECTOR */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-300">
            <MdFormatListNumbered className="text-gray-400" size={18} />
            <select
              className="bg-transparent text-[11px] font-bold text-gray-700 uppercase outline-none cursor-pointer"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={5}>05 Per Page</option>
              <option value={10}>10 Per Page</option>
              <option value={20}>20 Per Page</option>
              <option value={50}>50 Per Page</option>
            </select>
          </div>

          {/* FILTER */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-300">
            <MdFilterList className="text-gray-400" size={18} />
            <select
              className="bg-transparent text-[11px] font-bold text-gray-700 uppercase outline-none cursor-pointer"
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">Status: All</option>
              <option value="published">Active</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. INTERNAL SCROLLABLE BODY */}
      <div
        className="relative overflow-auto border-b border-gray-300 bg-white shadow-inner"
        style={{ height: "480px" }}
      >
        <table className="w-full text-left border-collapse table-fixed">
          <thead className="sticky top-0 z-20">
            <tr className="bg-gray-100 shadow-[0_1px_0_0_rgba(0,0,0,0.1)]">
              {columns?.map((col, index) => (
                <th
                  key={index}
                  style={{ width: col.width || "auto" }}
                  className="px-6 py-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.15em]"
                >
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.15em] text-right w-40">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 relative">
            {loading && (
              <tr className="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-50 flex items-center justify-center h-full w-full">
                <td className="font-bold text-black uppercase text-xs tracking-[0.3em] border border-black px-6 py-3 bg-white">
                  Syncing...
                </td>
              </tr>
            )}

            {data?.length > 0 ? (
              data.map((row, index) => (
                <tr
                  key={row.id || index}
                  className="hover:bg-gray-50/80 transition-colors group"
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      className="px-6 py-3 text-sm font-medium text-gray-700 break-words"
                    >
                      {col.render
                        ? col.render(row, (page - 1) * limit + index)
                        : row[col.key]}
                    </td>
                  ))}
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onView?.(row)}
                        className="p-1.5 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all bg-white"
                      >
                        <MdVisibility size={18} />
                      </button>
                      <button
                        onClick={() => onEdit?.(row)}
                        className="p-1.5 border border-gray-200 text-gray-400 hover:text-blue-700 hover:border-blue-700 transition-all bg-white"
                      >
                        <MdEdit size={18} />
                      </button>
                      <button
                        onClick={() => onDelete?.(row)}
                        className="p-1.5 border border-gray-200 text-gray-400 hover:text-red-700 hover:border-red-700 transition-all bg-white"
                      >
                        <MdDelete size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="py-24 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-300">
                    <MdInbox size={40} className="mb-2" />
                    <p className="text-xs font-bold uppercase tracking-widest">
                      No Records
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 3. FOOTER */}
      <div className="p-3 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Showing {(page - 1) * limit + 1} - {Math.min(page * limit, total)} of{" "}
          {total}
        </div>

        <div className="flex items-center h-9">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-2 border border-gray-300 bg-white hover:bg-black hover:text-white disabled:opacity-20 transition-all h-full flex items-center"
          >
            <MdChevronLeft size={20} />
          </button>

          <div className="flex border-t border-b border-gray-300 h-full">
            {totalPages > 0 &&
              [...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-4 text-[11px] font-bold transition-all border-r border-gray-300 last:border-r-0 h-full ${
                    page === i + 1
                      ? "bg-black text-white"
                      : "bg-white text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
          </div>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-2 border border-gray-300 bg-white hover:bg-black hover:text-white disabled:opacity-20 transition-all h-full flex items-center"
          >
            <MdChevronRight size={20} />
          </button>
        </div>
      </div>

      <style>{`
        .overflow-auto::-webkit-scrollbar { width: 5px; height: 5px; }
        .overflow-auto::-webkit-scrollbar-track { background: #f9fafb; }
        .overflow-auto::-webkit-scrollbar-thumb { background: #d1d5db; }
        .overflow-auto::-webkit-scrollbar-thumb:hover { background: #9ca3af; }
      `}</style>
    </div>
  );
};

export default DataTable;
