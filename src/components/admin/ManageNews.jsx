import React, { useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdNewspaper, MdAdd, MdStars } from "react-icons/md";
import { toast } from "react-toastify";
import DeleteNewsModal from "./modals/DeleteNewsModal";

import DataTable from "./DataTable";
import NewsModal from "./modals/NewsModal";
import ViewNewsModal from "./modals/ViewNewsModal";

import NewsService from "../../services/NewsService";
import { fetchAllNews } from "../../redux/slices/newsSlice";

const ManageNews = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { user } = useSelector((state) => state.auth);

  const newsPermissions = useMemo(() => {
    // 1. Target the 'NEWS' module from the user's permission array
    const newsModule = user?.permissions?.find((p) => p.module === "NEWS");
    return newsModule?.permission || [];
  }, [user]);

  // 2. Define permission helpers with ALL_ACCESS support
  const hasAllAccess = newsPermissions.includes("ALL_ACCESS");

  const canViewNews = hasAllAccess || newsPermissions.includes("VIEW");

  const canCreateNews = hasAllAccess || newsPermissions.includes("CREATE");

  const canEditNews = hasAllAccess || newsPermissions.includes("UPDATE");

  const canDeleteNews = hasAllAccess || newsPermissions.includes("DELETE");

  const newsFilters = [
    { label: "Published", value: "Published" },
    { label: "Draft", value: "Draft" },
  ];

  const columns = [
    {
      header: "ID",
      key: "id", // DataTable will handle sequential numbering
      width: "100px",
    },
    {
      header: "Headline",
      render: (row) => (
        <div className="flex flex-col max-w-[400px]">
          <span
            className="font-black text-black uppercase truncate tracking-tight"
            title={row.headline}
          >
            {row.headline}
          </span>
          {Number(row.isTopNews) === 1 && (
            <span className="text-[9px] text-amber-600 font-bold flex items-center gap-1 uppercase mt-1">
              <MdStars size={12} /> Featured Priority
            </span>
          )}
        </div>
      ),
      width: "45%",
    },
    {
      header: "Created At",
      render: (row) => (
        <span className="text-gray-500 font-bold">
          {row.created_at
            ? new Date(row.created_at).toLocaleDateString("en-GB")
            : "---"}
        </span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1 text-[9px] font-black uppercase border-2 ${
            row.status === "Published"
              ? "border-green-600 text-green-700 bg-green-50"
              : "border-gray-300 text-gray-400 bg-gray-50"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      try {
        const response = await NewsService.getAllNews({
          page,
          limit,
          search,
          status: filter === "all" ? undefined : filter,
        });
        return { items: response.data || [], total: response.meta?.total || 0 };
      } catch (error) {
        return { items: [], total: 0 };
      }
    },
    [refreshTrigger],
  );

  // 4. Update the bulk delete trigger
  const handleBulkDeleteClick = (ids) => {
    setDeleteTarget(ids);
    setIsDeleteModalOpen(true);
  };

  // 5. Final Confirmation Logic
  const handleConfirmDelete = async () => {
    try {
      if (Array.isArray(deleteTarget)) {
        // Bulk Logic
        await Promise.all(deleteTarget.map((id) => NewsService.deleteNews(id)));
        toast.success(`${deleteTarget.length} records purged`);
      } else {
        // Single Logic
        await NewsService.deleteNews(deleteTarget);
        toast.success("Record purged");
      }
      setIsDeleteModalOpen(false);
      setRefreshTrigger((p) => p + 1);
    } catch (error) {
      toast.error("Purge failed");
    }
  };

  const handleSave = async (formData) => {
    try {
      if (selectedNews) {
        await NewsService.updateNews(selectedNews.id, formData);
        toast.success("Record updated");
      } else {
        await NewsService.createNews(formData);
        toast.success("Record created");
      }
      setIsModalOpen(false);
      setRefreshTrigger((p) => p + 1);
      dispatch(fetchAllNews());
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleDelete = async (row) => {
    if (window.confirm("Permanently delete this record?")) {
      try {
        await NewsService.deleteNews(row.id);
        toast.success("Record deleted");
        setRefreshTrigger((p) => p + 1);
        dispatch(fetchAllNews());
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div className="flex items-center gap-2 text-green-700">
          <MdNewspaper size={40} />
          <h4 className="text-2xl font-black uppercase tracking-tight">
            News Management
          </h4>
        </div>
        <button
          onClick={() => {
            setSelectedNews(null);
            setIsModalOpen(true);
          }}
          className="bg-green-700  text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
        >
          <MdAdd size={20} /> Create News
        </button>
      </div>

      <DataTable
        key={refreshTrigger}
        columns={columns}
        fetchData={handleFetch}
        filterOptions={newsFilters}
        onBulkDelete={handleBulkDeleteClick}
        userPermissions={newsPermissions}
        onView={(row) => {
          setSelectedNews(row);
          setIsViewOpen(true);
        }}
        onEdit={(row) => {
          setSelectedNews(row);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
      />

      {isModalOpen && (
        <NewsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedNews}
          onSave={handleSave}
        />
      )}
      <ViewNewsModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        data={selectedNews}
      />

      <DeleteNewsModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        count={Array.isArray(deleteTarget) ? deleteTarget.length : 1}
      />
    </div>
  );
};

export default ManageNews;
