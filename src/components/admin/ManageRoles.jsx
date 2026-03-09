import React, { useState, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  MdAdminPanelSettings,
  MdAdd,
  MdSecurity,
  MdExtension,
} from "react-icons/md";
import { toast } from "react-toastify";

// Services
import RoleService from "../../services/RoleService";
import ModuleService from "../../services/ModuleService";

// Components & Modals
import DataTable from "./DataTable";
import RoleModal from "./modals/RoleModal";
import ModuleModal from "./modals/ModuleModal";
import RolePermission from "./modals/RolePermissionModal";

const ManageRoles = () => {
  // Use auth loading state if needed, or local loading
  const { loading } = useSelector((state) => state.auth || { loading: false });

  // State Management
  const [selectedRole, setSelectedRole] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Modal Visibility States
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [isPermissionOpen, setIsPermissionOpen] = useState(false);

  // Table Columns configured for Roles
  const columns = [
    {
      header: "ID",
      key: "id",
      width: "25%",
      render: (row) => (
        <span className="text-gray-400 font-mono text-xs">{row.id}</span>
      ),
    },
    {
      header: "Role Name",
      key: "name",
      width: "40%",
      render: (row) => (
        <span className="font-black uppercase text-green-800 tracking-tight">
          {row.name}
        </span>
      ),
    },
  ];

  // Fetch Logic linked to RoleService
  const fetchRolesData = useCallback(
    async ({ page, limit, search }) => {
      try {
        // Calling your real API via Service
        const response = await RoleService.getAllRoles({ page, limit, search });

        // Map response to DataTable format
        const items = response.data || response || [];
        const total = response.total || items.length;

        return {
          items: Array.isArray(items) ? items : [],
          total: total,
        };
      } catch (err) {
        console.error("Fetch Roles Error:", err);
        toast.error("Failed to load roles");
        return { items: [], total: 0 };
      }
    },
    [refreshTrigger],
  );

  // Delete Role Logic
  const handleDeleteRole = async (row) => {
    if (
      window.confirm(`Are you sure you want to delete the "${row.name}" role?`)
    ) {
      try {
        await RoleService.deleteRole(row.id);
        toast.success("Role deleted successfully", {
          style: { backgroundColor: "#15803d", color: "white" },
        });
        setRefreshTrigger((p) => p + 1);
      } catch (err) {
        toast.error(err.response?.data?.message || "Delete failed");
      }
    }
  };

  // Create Role Logic
  const handleSaveRole = async (roleData) => {
    try {
      await RoleService.createRole(roleData.name);
      toast.success("Role created successfully", {
        style: { backgroundColor: "#15803d", color: "white" },
      });
      setIsRoleModalOpen(false);
      setRefreshTrigger((p) => p + 1);
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Failed to create role";
      toast.error(message);
    }
  };

  // Create Module Logic
  const handleSaveModule = async (moduleData) => {
    try {
      await ModuleService.createModule(moduleData);
      toast.success("Module created successfully", {
        style: { backgroundColor: "#15803d", color: "white" },
      });
      setIsModuleModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Module creation failed");
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 bg-white min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-end border-b-2 border-black pb-8 gap-4">
        <div className="flex items-center gap-2 text-green-700">
          <MdAdminPanelSettings size={40} />
          <h4 className="text-2xl font-black uppercase tracking-tight">
            Role Management
          </h4>
        </div>
        <div className="flex ml-5 gap-4">
          <button
            onClick={() => setIsRoleModalOpen(true)}
            className="bg-green-700 text-white px-8 py-4 rounded-none font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center gap-3 shadow-lg"
          >
            <MdAdd size={20} /> Create Role
          </button>
        </div>
      </div>

      {/* TABLE - Now correctly fetching Roles */}
      <DataTable
        columns={columns}
        fetchData={fetchRolesData}
        onDelete={handleDeleteRole}
        isLoading={loading}
        // Removed User-specific filters/view for Role context
      />

      {/* MODALS */}
      {isRoleModalOpen && (
        <RoleModal
          isOpen={isRoleModalOpen}
          onClose={() => setIsRoleModalOpen(false)}
          onSave={handleSaveRole}
        />
      )}

      {isModuleModalOpen && (
        <ModuleModal
          isOpen={isModuleModalOpen}
          onClose={() => setIsModuleModalOpen(false)}
          onSave={handleSaveModule}
        />
      )}

      {isPermissionOpen && (
        <RolePermission
          isOpen={isPermissionOpen}
          onClose={() => setIsPermissionOpen(false)}
          role={selectedRole} // Pass the selected role object
        />
      )}
    </div>
  );
};

export default ManageRoles;
