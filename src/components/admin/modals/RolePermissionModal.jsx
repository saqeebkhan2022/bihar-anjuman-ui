import React, { useState, useEffect } from "react";
import { MdClose, MdCheck, MdChevronRight, MdShield } from "react-icons/md";
import ModuleService from "../../../services/ModuleService";
import PermissionService from "../../../services/PermissionService";
import RoleService from "../../../services/RoleService"; // Added RoleService
import { toast } from "react-toastify";

const RolePermissionModal = ({
  isOpen,
  onClose,
  role: initialRole,
  onSave,
}) => {
  const [activeRole, setActiveRole] = useState(initialRole);
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [permissionTypes, setPermissionTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch the Roles List for the Left Sidebar
  useEffect(() => {
    const fetchRolesList = async () => {
      if (!isOpen) return;
      try {
        const res = await RoleService.getAllRoles();
        setRoles(res.data || res || []);
      } catch (err) {
        toast.error("Failed to load roles list");
      }
    };
    fetchRolesList();
  }, [isOpen]);

  // 2. Build the Matrix whenever the activeRole or Modal state changes
  useEffect(() => {
    const initializeMatrix = async () => {
      if (!isOpen || !activeRole) return;
      setIsLoading(true);

      try {
        const [modulesRes, permsRes] = await Promise.all([
          ModuleService.getAllModules({ limit: 100 }),
          PermissionService.getAllPermissions(),
        ]);

        const modules = modulesRes.data || [];
        const pTypes = permsRes.data || [];
        setPermissionTypes(pTypes);

        const matrix = modules.map((mod) => {
          const modPerms = { module_id: mod.id, module_name: mod.name };
          pTypes.forEach((pt) => {
            const hasPermission = activeRole?.permissions?.some(
              (rp) => rp.module_id === mod.id && rp.permission_id === pt.id,
            );
            modPerms[pt.id] = hasPermission || false;
          });
          return modPerms;
        });

        setPermissions(matrix);
      } catch (err) {
        toast.error("Failed to load permission settings");
      } finally {
        setIsLoading(false);
      }
    };

    initializeMatrix();
  }, [isOpen, activeRole]);

  if (!isOpen) return null;

  const togglePermission = (moduleId, permissionId) => {
    setPermissions((prev) =>
      prev.map((row) =>
        row.module_id === moduleId
          ? { ...row, [permissionId]: !row[permissionId] }
          : row,
      ),
    );
  };

  const Checkbox = ({ checked }) => (
    <div
      className={`w-6 h-6 border-2 flex items-center justify-center transition-all ${
        checked ? "bg-green-700 border-green-700" : "border-gray-300 bg-white"
      }`}
    >
      {checked && <MdCheck className="text-white" size={16} />}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-7xl h-[90vh] shadow-2xl flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="px-8 py-5 bg-green-700 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <MdShield className="text-green-200" size={24} />
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
              Access Control Matrix
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/10 p-1"
          >
            <MdClose size={28} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* LEFT SIDEBAR: ROLE SELECTION */}
          <div className="w-72 border-r bg-gray-50 flex flex-col shrink-0">
            <div className="p-6 border-b bg-white">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                Select Role
              </span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActiveRole(r)}
                  className={`w-full flex items-center justify-between px-6 py-5 border-b transition-all ${
                    activeRole?.id === r.id
                      ? "bg-white border-l-4 border-l-green-700 text-green-700 shadow-sm"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-tight">
                    {r.name}
                  </span>
                  {activeRole?.id === r.id && <MdChevronRight size={20} />}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL: PERMISSIONS TABLE */}
          <div className="flex-1 flex flex-col bg-white">
            {isLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSave({ role_id: activeRole.id, permissions });
                }}
                className="flex flex-col flex-1 overflow-hidden"
              >
                <div className="flex-1 overflow-y-auto p-10">
                  <table className="w-full border-separate border-spacing-0">
                    <thead className="sticky top-0 bg-white z-10">
                      <tr>
                        <th className="py-4 text-left text-[10px] font-black uppercase text-gray-400 border-b-2 pr-4">
                          Module
                        </th>
                        {permissionTypes.map((pt) => (
                          <th
                            key={pt.id}
                            className="py-4 text-center text-[10px] font-black uppercase text-gray-400 border-b-2 px-2"
                          >
                            {pt.name.replace("_", " ")}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {permissions.map((row) => (
                        <tr
                          key={row.module_id}
                          className="hover:bg-green-50/30 transition-colors"
                        >
                          <td className="py-5 font-black uppercase text-gray-700 text-xs">
                            {row.module_name}
                          </td>
                          {permissionTypes.map((pt) => (
                            <td
                              key={pt.id}
                              className="py-4 cursor-pointer"
                              onClick={() =>
                                togglePermission(row.module_id, pt.id)
                              }
                            >
                              <div className="flex justify-center">
                                <Checkbox checked={row[pt.id]} />
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* FOOTER ACTIONS */}
                <div className="p-8 border-t bg-gray-50 flex justify-between items-center shrink-0">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    Editing:{" "}
                    <span className="text-green-700">{activeRole?.name}</span>
                  </p>
                  <div className="flex gap-6">
                    <button
                      type="button"
                      onClick={onClose}
                      className="text-xs font-black uppercase text-gray-400 tracking-widest"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-green-700 hover:bg-green-800 text-white px-12 py-4 text-xs font-black uppercase tracking-[0.2em] shadow-lg transition-transform active:scale-95"
                    >
                      Apply Permissions
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RolePermissionModal;
