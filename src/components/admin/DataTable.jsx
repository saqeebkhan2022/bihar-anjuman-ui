import React, { useState, useEffect, useRef } from "react";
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
  MdOutlineClearAll,
  MdCheck,
} from "react-icons/md";

const DataTable = ({
  columns = [],
  fetchData,
  onEdit,
  onDelete,
  onView,
  onBulkDelete,
  filterOptions = [],
  userPermissions = [],
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [selectedIds, setSelectedIds] = useState([]);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (fetchData) loadTableData();
  }, [page, search, filter, limit, fetchData]);

  const loadTableData = async () => {
    setLoading(true);
    try {
      const response = await fetchData({ page, limit, search, filter });
      setData(response?.items || []);
      setTotal(response?.total || 0);
      setSelectedIds([]);
    } catch (error) {
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === data.length && data.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(data.map((item) => item.id));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleClearFilters = () => {
    setSearch("");
    setFilter("all");
    setPage(1);
    if (searchInputRef.current) searchInputRef.current.value = "";
  };

  const totalPages = Math.max(0, Math.ceil(total / limit)) || 0;

  // 1. Define the Master Access check
  const hasAllAccess = userPermissions.includes("ALL_ACCESS");

  // 2. Define individual flags (They return true if they have specific perm OR All Access)
  const canView = hasAllAccess || userPermissions.includes("VIEW");

  const canCreate = hasAllAccess || userPermissions.includes("CREATE");

  const canEdit = hasAllAccess || userPermissions.includes("UPDATE");

  const canDelete = hasAllAccess || userPermissions.includes("DELETE");

  return (
    <div className="bg-white border border-gray-300 shadow-none font-sans flex flex-col h-full">
      {/* 1. TOOLBAR - Corporate Style */}
      <div className="p-4 flex flex-col lg:flex-row justify-between items-center gap-4 bg-gray-50 border-b border-gray-300">
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="relative w-full lg:w-80 group">
            <MdSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors"
              size={20}
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="SEARCH RECORDS..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-none outline-none focus:border-black transition-all text-xs font-bold tracking-widest uppercase"
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-700 transition-colors"
          >
            <MdOutlineClearAll size={18} /> CLEAR
          </button>
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          {selectedIds.length > 0 && canDelete && (
            <button
              onClick={() => onBulkDelete?.(selectedIds)}
              className="bg-red-700 text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 mr-4"
            >
              <MdDelete size={16} /> Delete Selected ({selectedIds.length})
            </button>
          )}

          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-300">
            <MdFormatListNumbered className="text-gray-400" size={18} />
            <select
              className="bg-transparent text-[11px] font-black text-gray-700 uppercase outline-none cursor-pointer"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={5}>05 Per Page</option>
              <option value={10}>10 Per Page</option>
              <option value={20}>20 Per Page</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-300">
            <MdFilterList className="text-gray-400" size={18} />
            <select
              className="bg-transparent text-[11px] font-black text-gray-700 uppercase outline-none cursor-pointer"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Status: All</option>
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 2. BODY */}
      <div
        className="relative overflow-auto border-b border-gray-300 bg-white"
        style={{ height: "480px" }}
      >
        <table className="w-full text-left border-collapse table-fixed">
          <thead className="sticky top-0 z-20 bg-gray-100">
            <tr className="shadow-[0_1px_0_0_rgba(0,0,0,0.1)]">
              <th className="w-16 px-6 py-4">
                <div
                  onClick={handleSelectAll}
                  className={`w-5 h-5 border-2 flex items-center justify-center cursor-pointer ${selectedIds.length === data.length && data.length > 0 ? "bg-black border-black" : "bg-white border-gray-300"}`}
                >
                  {selectedIds.length === data.length && data.length > 0 && (
                    <MdCheck className="text-white" size={14} />
                  )}
                </div>
              </th>
              {columns?.map((col, index) => (
                <th
                  key={index}
                  style={{ width: col.width || "auto" }}
                  className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]"
                >
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] text-right w-40">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 relative">
            {loading && (
              <tr className="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-50 flex items-center justify-center h-full w-full">
                <td className="font-black text-black uppercase text-xs tracking-[0.4em] border-2 border-black px-8 py-4 bg-white">
                  Syncing...
                </td>
              </tr>
            )}

            {data?.length > 0 ? (
              data.map((row, index) => {
                const isSelected = selectedIds.includes(row.id);
                const serialNum = String(
                  (page - 1) * limit + (index + 1),
                ).padStart(3, "0");
                return (
                  <tr
                    key={row.id}
                    className={`transition-colors group ${isSelected ? "bg-gray-50" : "hover:bg-gray-50/50"}`}
                  >
                    <td className="px-6 py-4">
                      {canDelete && (
                        <div
                          onClick={() => handleSelectRow(row.id)}
                          className={`w-5 h-5 border-2 flex items-center justify-center cursor-pointer ${isSelected ? "bg-black border-black" : "bg-white border-gray-300 group-hover:border-black"}`}
                        >
                          {isSelected && (
                            <MdCheck className="text-white" size={14} />
                          )}
                        </div>
                      )}
                    </td>
                    {columns.map((col, colIdx) => (
                      <td
                        key={colIdx}
                        className="px-6 py-4 text-sm font-bold text-gray-700 uppercase tracking-tight"
                      >
                        {col.key === "id" ? (
                          <span className="text-gray-400 font-black">
                            #{serialNum}
                          </span>
                        ) : col.render ? (
                          col.render(row, index)
                        ) : (
                          row[col.key]
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {canView && onView && (
                          <button
                            onClick={() => onView?.(row)}
                            className="p-1.5 border border-gray-200 text-gray-400 hover:text-black hover:border-black bg-white transition-all"
                          >
                            <MdVisibility size={18} />
                          </button>
                        )}
                        {canEdit && onEdit && (
                          <button
                            onClick={() => onEdit?.(row)}
                            className="p-1.5 border border-gray-200 text-gray-400 hover:text-blue-700 hover:border-blue-700 bg-white transition-all"
                          >
                            <MdEdit size={18} />
                          </button>
                        )}

                        {canDelete && onDelete && (
                          <button
                            onClick={() => onDelete?.(row)}
                            className="p-1.5 border border-gray-200 text-gray-400 hover:text-red-700 hover:border-red-700 bg-white transition-all"
                          >
                            <MdDelete size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={columns.length + 2} className="py-24 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-300">
                    <MdInbox size={40} className="mb-2" />
                    <p className="text-xs font-black uppercase tracking-widest">
                      No Records Found
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 3. FOOTER */}
      <div className="p-4 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
          Showing{" "}
          <span className="text-black">
            {(page - 1) * limit + 1}-{Math.min(page * limit, total)}
          </span>{" "}
          of {total}
        </div>
        <div className="flex items-center h-10 border border-gray-300 bg-white shadow-sm">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 border-r border-gray-300 hover:bg-black hover:text-white disabled:opacity-20 transition-all h-full"
          >
            <MdChevronLeft size={20} />
          </button>
          <div className="flex h-full">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 text-[11px] font-black border-r border-gray-300 last:border-r-0 h-full transition-all ${page === i + 1 ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 border-l border-gray-300 hover:bg-black hover:text-white disabled:opacity-20 transition-all h-full"
          >
            <MdChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
