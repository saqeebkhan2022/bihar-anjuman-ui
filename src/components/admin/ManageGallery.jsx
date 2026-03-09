import React, { useState, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { MdCollections, MdAdd, MdPlayCircle, MdImage } from "react-icons/md";
import { IoLogoYoutube } from "react-icons/io";
import { IoMdImage } from "react-icons/io";

import { toast } from "react-toastify";
import DataTable from "./DataTable";
import GalleryModal from "./modals/GalleryModal";
import ViewGalleryModal from "./modals/ViewGalleryModal";
import DeleteNewsModal from "./modals/DeleteNewsModal";
import GalleryService from "../../services/GalleryService";

const ManageGallery = () => {
  const { user } = useSelector((state) => state.auth);

  const galleryPermissions = useMemo(() => {
    const galleryModule = user?.permissions?.find(
      (p) => p.module === "GALLERY",
    );
    return galleryModule?.permission || [];
  }, [user]);

  // Permission helpers
  const canCreate = galleryPermissions.includes("CREATE");
  const canDelete = galleryPermissions.includes("DELETE");
  const canEdit =
    galleryPermissions.includes("UPDATE") ||
    galleryPermissions.includes("CREATE");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const columns = [
    { header: "ID", key: "id", width: "80px" },
    {
      header: "Media Title",
      render: (row) => (
        <div className="flex items-center gap-4">
          {/* <div className="w-12 h-12 bg-gray-100  flex items-center justify-center"> */}
          {row.type === "VIDEO" ? (
            <IoLogoYoutube className="text-red-600" />
          ) : (
            <IoMdImage className="text-green-600" />
          )}
          {/* </div> */}
          <span className="font-black uppercase text-xs">{row.title}</span>
        </div>
      ),
      width: "50%",
    },
    {
      header: "Type",
      render: (row) => (
        <span className="text-[10px] font-black uppercase text-gray-400">
          {row.type}
        </span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-2 py-1 text-[9px] font-black uppercase border ${row.status === "Active" ? "border-green-600 text-green-600" : "border-gray-300 text-gray-300"}`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      try {
        const response = await GalleryService.getAllGallery({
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

  const handleSave = async (modalFormData) => {
    try {
      const payload = {
        title: modalFormData.title,
        status: modalFormData.status,
        type: modalFormData.type,
        ytLinks: modalFormData.type === "VIDEO" ? [modalFormData.ytLink] : [],
      };

      // imageFiles is the array of raw Files we created in the Modal
      const files =
        modalFormData.type === "IMAGE" ? modalFormData.imageFiles : [];

      if (selectedItem) {
        // For updates, we usually only allow changing one image at a time
        await GalleryService.updateGallery(selectedItem.id, payload, files[0]);
      } else {
        // For creation, pass the array of 1-3 files
        await GalleryService.createGallery(payload, files);
      }

      setIsModalOpen(false);
      loadGalleryData(); // Refresh your list
    } catch (err) {
      alert(err); // Now this will show the "Max limit" message correctly
    }
  };

  const handleDelete = async () => {
    try {
      if (Array.isArray(deleteTarget)) {
        await Promise.all(
          deleteTarget.map((id) => GalleryService.deleteGalleryById(id)),
        );
      } else {
        await GalleryService.deleteGalleryById(deleteTarget);
      }
      toast.success("Gallery item(s) purged");
      setIsDeleteOpen(false);
      setRefreshTrigger((p) => p + 1);
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div className="flex items-center gap-2 text-green-700">
          <MdCollections size={40} />
          <h4 className="text-2xl font-black uppercase tracking-tight">
            Gallery Management
          </h4>
        </div>
        {canCreate && (
          <button
            onClick={() => {
              setSelectedItem(null);
              setIsModalOpen(true);
            }}
            className="bg-green-700  text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
          >
            <MdAdd size={20} /> Create Gallery
          </button>
        )}
      </div>

      <DataTable
        key={refreshTrigger}
        columns={columns}
        fetchData={handleFetch}
        userPermissions={galleryPermissions}
        onView={(row) => {
          setSelectedItem(row);
          setIsViewOpen(true);
        }}
        onEdit={(row) => {
          setSelectedItem(row);
          setIsModalOpen(true);
        }}
        onDelete={(row) => {
          setDeleteTarget(row.id);
          setIsDeleteOpen(true);
        }}
        onBulkDelete={(ids) => {
          setDeleteTarget(ids);
          setIsDeleteOpen(true);
        }}
      />

      {isModalOpen && (
        <GalleryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedItem}
          onSave={handleSave}
        />
      )}
      {isViewOpen && (
        <ViewGalleryModal
          isOpen={isViewOpen}
          onClose={() => setIsViewOpen(false)}
          data={selectedItem}
        />
      )}

      <DeleteNewsModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        count={Array.isArray(deleteTarget) ? deleteTarget.length : 1}
      />
    </div>
  );
};

export default ManageGallery;
