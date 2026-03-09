import React, { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdAdminPanelSettings, MdAdd, MdSecurity } from "react-icons/md";
import { toast } from "react-toastify";
import RoleModal from "./modals/RoleModal";
import ModuleModal from "./modals/ModuleModal";
import RoleService from "../../services/RoleService";
import ModuleService from "../../services/ModuleService";
import AuthService from "../../services/AuthService";

import { demoUser } from "../../mocks/users";

// Redux Actions (create later like eventSlice)
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../../redux/slices/userSlice";

import DataTable from "./DataTable";
import RolePermission from "./modals/RolePermissionModal";
import AuthModal from "./modals/AuthModal";
import ViewAuthModal from "./modals/ViewAuthModal";

const ManageAuth = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(demoUser);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isPermissionOpen, setIsPermissionOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);

  // Filters
  const roleFilters = [
    { label: "All", value: "all" },
    { label: "Admin", value: "ADMIN" },
    { label: "Manager", value: "MANAGER" },
    { label: "Editor", value: "EDITOR" },
  ];

  // Table Columns
  const columns = [
    {
      header: "User ID",
      key: "id",
      width: "100px",
    },
    {
      header: "User",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-black uppercase">{row.name}</span>
          <span className="text-xs text-gray-500">{row.email}</span>
        </div>
      ),
      width: "40%",
    },
    {
      header: "Role",
      render: (row) => (
        <span className="flex items-center gap-2 text-indigo-700 font-bold">
          <MdSecurity size={16} />
          {row.role || "N/A"}
        </span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`px-3 py-1 text-[9px] font-black uppercase border-2 ${
            row.active
              ? "border-green-600 text-green-700 bg-green-50"
              : "border-red-600 text-red-700 bg-red-50"
          }`}
        >
          {row.active ? "ACTIVE" : "INACTIVE"}
        </span>
      ),
    },

    {
      header: "Permissions",
      render: (row) => (
        <button
          onClick={() => {
            setSelectedUser(row);
            setIsPermissionOpen(true);
          }}
          className="flex items-center gap-2 px-3 py-1 border-2 border-indigo-600 text-indigo-700 font-bold text-xs hover:bg-indigo-50"
        >
          <MdSecurity size={16} />
          Permissions
        </button>
      ),
    },
  ];

  const USE_MOCK = true;

  const handleFetch = useCallback(
    async ({ page, limit, search, filter }) => {
      // ✅ MOCK MODE (NO API)
      if (USE_MOCK) {
        return {
          items: [demoUser],
          total: 1,
        };
      }

      // ✅ REAL API MODE
      const params = {
        page,
        limit,
        search,
        role: filter === "all" ? null : filter,
        sortBy: "created_at",
        order: "DESC",
      };

      const resultAction = await dispatch(fetchUsers(params));

      if (fetchUsers.fulfilled.match(resultAction)) {
        return {
          items: resultAction.payload.data,
          total: resultAction.payload.meta.total,
        };
      }

      return { items: [], total: 0 };
    },
    [dispatch, refreshTrigger],
  );

  // Delete
  const handleDelete = async (row) => {
    if (window.confirm("Delete this user?")) {
      try {
        await dispatch(deleteUser(row.id)).unwrap();
        toast.success("User deleted");
        setRefreshTrigger((p) => p + 1);
      } catch (err) {
        toast.error(err || "Delete failed");
      }
    }
  };

  // Save (Create / Update)

  const handleSave = async (formData) => {
    try {
      if (selectedUser) {
        // Logic for update (if you have an authService.updateUser)
        // await authService.updateUser(selectedUser.id, formData);
        toast.success("User updated successfully", {
          style: { backgroundColor: "#15803d", color: "white" },
        });
      } else {
        // Direct call to the Service
        await AuthService.createUser(formData);

        toast.success("User created successfully", {
          style: { backgroundColor: "#15803d", color: "white" },
        });
      }

      setIsModalOpen(false);
      // Refresh the table/list
      if (setRefreshTrigger) setRefreshTrigger((p) => p + 1);
    } catch (err) {
      // 'err' here is the string thrown by authService (e.g., "Email already registered")
      toast.error(err);
    }
  };

  const handleSaveRole = async (roleData) => {
    try {
      await RoleService.createRole(roleData.name);
      toast.success("Role created successfully", {
        style: { backgroundColor: "#15803d", color: "white" },
      });
      setIsRoleModalOpen(false);
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Failed to create role";

      toast.error(message);
      console.error("Role Creation Error:", err.response?.data);
    }
  };

  // Function to save Module
  const handleSaveModule = async (moduleData) => {
    try {
      await ModuleService.createModule(moduleData);
      toast.success("Module created successfully");
      setIsModuleModalOpen(false);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div className="flex items-center gap-2 text-green-700">
          <MdAdminPanelSettings size={40} />
          <h4 className="text-2xl font-black uppercase tracking-tight">
            Authentication Management
          </h4>
        </div>
        <div className="flex ml-5 gap-4">
          <button
            onClick={() => setIsRoleModalOpen(true)}
            className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
          >
            <MdAdd size={20} /> Create Role
          </button>

          <button
            onClick={() => setIsModuleModalOpen(true)}
            className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
          >
            <MdAdd size={20} /> Create Module
          </button>

          <button
            onClick={() => {
              setSelectedUser(null);
              setIsModalOpen(true);
            }}
            className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
          >
            <MdAdd size={20} /> Create User
          </button>
        </div>
      </div>

      {/* TABLE */}
      <DataTable
        columns={columns}
        fetchData={handleFetch}
        filterOptions={roleFilters}
        onView={(row) => {
          setSelectedUser(row);
          setIsViewOpen(true);
        }}
        onEdit={(row) => {
          setSelectedUser(row);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
        isLoading={loading}
      />

      {/* CREATE / EDIT */}
      {isModalOpen && (
        <AuthModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedUser}
          onSave={handleSave}
        />
      )}

      {/* VIEW */}
      {isViewOpen && (
        <ViewAuthModal
          isOpen={isViewOpen}
          onClose={() => setIsViewOpen(false)}
          data={selectedUser}
        />
      )}

      {/* PERMISSION MODAL */}
      {isPermissionOpen && (
        <RolePermission
          isOpen={isPermissionOpen}
          onClose={() => setIsPermissionOpen(false)}
          user={selectedUser}
        />
      )}

      {isRoleModalOpen && (
        <RoleModal
          isOpen={isRoleModalOpen}
          onClose={() => setIsRoleModalOpen(false)}
          onSave={handleSaveRole}
        />
      )}

      {/* Module Modal */}
      {isModuleModalOpen && (
        <ModuleModal
          isOpen={isModuleModalOpen}
          onClose={() => setIsModuleModalOpen(false)}
          onSave={handleSaveModule}
        />
      )}
    </div>
  );
};

export default ManageAuth;
