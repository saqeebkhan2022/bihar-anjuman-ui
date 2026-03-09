import React, { useState, useEffect } from "react";
import {
  MdClose,
  MdCheck,
  MdPerson,
  MdEmail,
  MdLock,
  MdSecurity,
} from "react-icons/md";
import RoleService from "../../../services/RoleService";

const AuthModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "",
    active: true,
  });
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(false);

  // Fetch Roles from API
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoadingRoles(true);
        const response = await RoleService.getAllRoles();

        // Since your log shows { success: true, data: Array(3) }
        // We need to set 'response.data' into our state
        if (response && response.data) {
          setRoles(response.data);
        } else {
          setRoles([]);
        }
      } catch (error) {
        console.error("Error fetching roles:", error);
        setRoles([]);
      } finally {
        setLoadingRoles(false);
      }
    };
    if (isOpen) fetchRoles();
  }, [isOpen]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        password: "",
        role_id: initialData.role_id || "",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        role_id: "",
        active: true,
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      {/* Reduced Width: max-w-2xl and Auto Height */}
      <div className="bg-white w-full max-w-2xl border border-gray-300 flex flex-col shadow-2xl overflow-hidden">
        {/* HEADER */}
        <div className="px-6 py-4 bg-green-700 flex justify-between items-center">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] text-white flex items-center gap-2">
            <MdSecurity size={18} /> User Authorization
          </h2>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-0.5 hover:bg-white hover:text-green-700 transition-all"
          >
            <MdClose size={20} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(formData);
          }}
          className="p-8"
        >
          <div className="space-y-6">
            {/* NAME */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Full Name
              </label>
              <div className="relative border-b-2 border-gray-200 focus-within:border-green-700 transition-all">
                <MdPerson
                  className="absolute left-0 top-1 text-gray-400"
                  size={20}
                />
                <input
                  required
                  className="w-full pl-8 pb-2 text-lg font-black outline-none bg-transparent uppercase"
                  placeholder="EX: SAQEEB KHAN"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Email Address
              </label>
              <div className="relative border-b-2 border-gray-200 focus-within:border-green-700 transition-all">
                <MdEmail
                  className="absolute left-0 top-1 text-gray-400"
                  size={18}
                />
                <input
                  required
                  type="email"
                  className="w-full pl-8 pb-2 text-sm font-bold outline-none bg-transparent"
                  placeholder="name@biharanjuman.org"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* DYNAMIC ROLES FROM API */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  Assign Role
                </label>
                <select
                  required
                  className="w-full border-2 border-gray-200 p-2.5 text-[11px] font-black uppercase outline-none focus:border-green-700 bg-gray-50"
                  value={formData.role_id}
                  onChange={(e) =>
                    setFormData({ ...formData, role_id: e.target.value })
                  }
                >
                  <option value="">
                    {loadingRoles ? "Loading Roles..." : "Select Role"}
                  </option>
                  {Array.isArray(roles) &&
                    roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                </select>
              </div>

              {/* PASSWORD (Only for New Users) */}
              {!initialData && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Temp Password
                  </label>
                  <div className="relative border-b-2 border-gray-200 focus-within:border-green-700 transition-all">
                    <MdLock
                      className="absolute left-0 top-2 text-gray-400"
                      size={18}
                    />
                    <input
                      required
                      type="password"
                      className="w-full pl-8 pb-2 text-sm outline-none bg-transparent"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            </div>

            {/* STATUS TOGGLE */}
            <div
              onClick={() =>
                setFormData({ ...formData, active: !formData.active })
              }
              className="flex items-center gap-4 p-3 border-2 border-gray-100 bg-gray-50/50 cursor-pointer select-none transition-all hover:border-green-200"
            >
              <div
                className={`w-5 h-5 border-2 flex items-center justify-center transition-all ${formData.active ? "bg-green-700 border-green-700" : "bg-white border-gray-300"}`}
              >
                {formData.active && (
                  <MdCheck className="text-white" size={14} />
                )}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">
                Account Status: {formData.active ? "Active" : "Suspended"}
              </span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="mt-10 flex justify-end gap-4 border-t border-gray-100 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] font-black uppercase text-gray-400 tracking-widest hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-700 text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-green-800 transition-all shadow-lg shadow-green-900/20"
            >
              {initialData ? "Update Access" : "Create Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
