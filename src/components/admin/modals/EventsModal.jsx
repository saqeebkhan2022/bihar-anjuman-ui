// import React, { useState, useEffect } from "react";
// import {
//   MdClose,
//   MdCheck,
//   MdLink,
//   MdPlace,
//   MdDevices,
//   MdMap,
// } from "react-icons/md";

// const EventsModal = ({ isOpen, onClose, initialData, onSave }) => {
//   const [formData, setFormData] = useState({
//     title: "",
//     date: "",
//     time: "",
//     location: "",
//     zoomLink: "",
//     description: "",
//     isTopNews: false,
//     status: "Draft",
//     eventType: "Online", // New Field
//   });

//   const [hour, setHour] = useState("08");
//   const [minute, setMinute] = useState("00");
//   const [period, setPeriod] = useState("PM");
//   const [timezone, setTimezone] = useState("IST");

//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         ...initialData,
//         eventType: initialData.eventType || "Online",
//       });
//       if (initialData.time) {
//         const parts = initialData.time.split(" ");
//         if (parts[0]) {
//           const [h, m] = parts[0].split(":");
//           setHour(h);
//           setMinute(m);
//         }
//         if (parts[1]) setPeriod(parts[1]);
//         if (parts[2]) setTimezone(parts[2]);
//       }
//     } else {
//       setFormData({
//         title: "",
//         date: "",
//         time: "",
//         location: "",
//         zoomLink: "",
//         description: "",
//         isTopNews: false,
//         status: "Draft",
//         eventType: "Online",
//       });
//     }
//   }, [initialData, isOpen]);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       time: `${hour}:${minute} ${period} ${timezone}`,
//     }));
//   }, [hour, minute, period, timezone]);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
//       <div className="bg-white w-full max-w-7xl border border-gray-300 flex flex-col h-[90vh]">
//         <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
//           <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
//             Event Configuration
//           </h2>
//           <button
//             onClick={onClose}
//             className="text-white border-2 border-white p-1"
//           >
//             <MdClose size={24} />
//           </button>
//         </div>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             onSave(formData);
//           }}
//           className="flex flex-1 overflow-hidden"
//         >
//           {/* LEFT COLUMN */}
//           <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 space-y-8 overflow-y-auto">
//             {/* EVENT TYPE TOGGLE */}
//             <div className="space-y-3">
//               <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
//                 Event Format
//               </label>
//               <div className="flex border-2 border-gray-300 p-1 bg-white">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setFormData({ ...formData, eventType: "Online" })
//                   }
//                   className={`flex-1 py-2 text-[10px] font-black uppercase flex items-center justify-center gap-2 ${formData.eventType === "Online" ? "bg-green-700 text-white" : "text-gray-400"}`}
//                 >
//                   <MdDevices size={14} /> Online
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setFormData({ ...formData, eventType: "Offline" })
//                   }
//                   className={`flex-1 py-2 text-[10px] font-black uppercase flex items-center justify-center gap-2 ${formData.eventType === "Offline" ? "bg-green-700 text-white" : "text-gray-400"}`}
//                 >
//                   <MdMap size={14} /> Offline
//                 </button>
//               </div>
//             </div>

//             <div className="space-y-3">
//               <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
//                 Event Status
//               </label>
//               <select
//                 className="w-full border-2 border-gray-300 p-3 text-xs font-black uppercase outline-none bg-white focus:border-green-700"
//                 value={formData.status}
//                 onChange={(e) =>
//                   setFormData({ ...formData, status: e.target.value })
//                 }
//               >
//                 <option value="Draft">Draft</option>
//                 <option value="Published">Published</option>
//               </select>
//             </div>

//             <div className="space-y-4">
//               <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
//                 Schedule Logistics
//               </label>
//               <input
//                 type="date"
//                 className="w-full border-2 border-gray-300 p-3 text-xs font-bold outline-none focus:border-green-700 bg-white"
//                 value={formData.date}
//                 onChange={(e) =>
//                   setFormData({ ...formData, date: e.target.value })
//                 }
//               />

//               <div className="space-y-2">
//                 <div className="grid grid-cols-2 gap-2">
//                   <select
//                     value={hour}
//                     onChange={(e) => setHour(e.target.value)}
//                     className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700"
//                   >
//                     {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
//                       <option key={h} value={h < 10 ? `0${h}` : h}>
//                         {h < 10 ? `0${h}` : h}
//                       </option>
//                     ))}
//                   </select>
//                   <select
//                     value={minute}
//                     onChange={(e) => setMinute(e.target.value)}
//                     className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700"
//                   >
//                     {["00", "15", "30", "45"].map((m) => (
//                       <option key={m} value={m}>
//                         {m}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="grid grid-cols-2 gap-2">
//                   <select
//                     value={period}
//                     onChange={(e) => setPeriod(e.target.value)}
//                     className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700 bg-gray-100"
//                   >
//                     <option value="AM">AM</option>
//                     <option value="PM">PM</option>
//                   </select>
//                   <select
//                     value={timezone}
//                     onChange={(e) => setTimezone(e.target.value)}
//                     className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700 bg-gray-100"
//                   >
//                     <option value="IST">IST</option>
//                     <option value="GMT">GMT</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             <div
//               onClick={() =>
//                 setFormData({ ...formData, isTopNews: !formData.isTopNews })
//               }
//               className="flex items-center gap-4 p-4 border-2 border-gray-300 bg-white cursor-pointer select-none"
//             >
//               <div
//                 className={`w-6 h-6 border-2 flex items-center justify-center ${formData.isTopNews ? "bg-green-700 border-green-700" : "bg-white border-gray-300"}`}
//               >
//                 {formData.isTopNews && (
//                   <MdCheck className="text-white" size={18} />
//                 )}
//               </div>
//               <span className="text-[11px] font-black uppercase tracking-widest">
//                 Featured Event
//               </span>
//             </div>
//           </div>

//           {/* RIGHT COLUMN */}
//           <div className="w-3/4 p-10 flex flex-col bg-white overflow-y-auto">
//             <div className="grid grid-cols-2 gap-8 mb-8">
//               <div className="col-span-2">
//                 <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
//                   Event Title
//                 </label>
//                 <input
//                   required
//                   className="w-full border-b-2 border-gray-200 pb-3 text-2xl font-black outline-none focus:border-green-700 uppercase"
//                   placeholder="Global Chapter Online Meet..."
//                   value={formData.title}
//                   onChange={(e) =>
//                     setFormData({ ...formData, title: e.target.value })
//                   }
//                 />
//               </div>
//               <div>
//                 <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
//                   Location / Venue
//                 </label>
//                 <div className="relative">
//                   <MdPlace className="absolute left-0 top-1 text-gray-400" />
//                   <input
//                     className="w-full border-b-2 border-gray-200 pl-6 pb-2 text-sm outline-none focus:border-green-700"
//                     placeholder={
//                       formData.eventType === "Online"
//                         ? "Zoom (Online)"
//                         : "Enter Physical Address..."
//                     }
//                     value={formData.location}
//                     onChange={(e) =>
//                       setFormData({ ...formData, location: e.target.value })
//                     }
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
//                   Zoom / Registration Link
//                 </label>
//                 <div className="relative">
//                   <MdLink className="absolute left-0 top-1 text-gray-400" />
//                   <input
//                     className="w-full border-b-2 border-gray-200 pl-6 pb-2 text-sm font-mono text-blue-600 outline-none focus:border-green-700"
//                     placeholder="https://zoom.us/..."
//                     value={formData.zoomLink}
//                     onChange={(e) =>
//                       setFormData({ ...formData, zoomLink: e.target.value })
//                     }
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="flex-1 flex flex-col min-h-[250px]">
//               <label className="text-[11px] font-black uppercase tracking-widest block mb-3">
//                 Event Description
//               </label>
//               <textarea
//                 required
//                 className="flex-1 w-full border-2 border-gray-200 p-6 text-base font-medium outline-none resize-none leading-relaxed focus:border-green-700 font-serif bg-gray-50/30"
//                 placeholder="Describe the event goals..."
//                 value={formData.description}
//                 onChange={(e) =>
//                   setFormData({ ...formData, description: e.target.value })
//                 }
//               />
//             </div>

//             <div className="mt-8 flex justify-end gap-6">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="text-xs font-black uppercase text-gray-400"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em]"
//               >
//                 Finalize Event
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EventsModal;

import React, { useState, useEffect } from "react";
import {
  MdClose,
  MdCheck,
  MdLink,
  MdPlace,
  MdDevices,
  MdMap,
} from "react-icons/md";

const EventsModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    event_date: "",
    event_time: "",
    location: "",
    link: "",
    description: "",
    isFeatured: false,
    status: "DRAFT",
    format: "ONLINE",
  });

  const [hour, setHour] = useState("08");
  const [minute, setMinute] = useState("00");
  const [period, setPeriod] = useState("PM");
  const [timezone, setTimezone] = useState("IST");

  useEffect(() => {
    if (initialData) {
      // Input[type=date] requires YYYY-MM-DD format
      const dbDate = initialData.event_date
        ? initialData.event_date.split("T")[0]
        : "";

      setFormData({
        ...initialData,
        event_date: dbDate,
        format: initialData.format || "ONLINE",
        status: initialData.status || "DRAFT",
      });

      if (initialData.event_time) {
        const parts = initialData.event_time.split(" ");
        if (parts[0]) {
          const [h, m] = parts[0].split(":");
          setHour(h);
          setMinute(m);
        }
        if (parts[1]) setPeriod(parts[1]);
        if (parts[2]) setTimezone(parts[2]);
      }
    } else {
      setFormData({
        title: "",
        event_date: "",
        event_time: "",
        location: "",
        link: "",
        description: "",
        isFeatured: false,
        status: "DRAFT",
        format: "ONLINE",
      });
    }
  }, [initialData, isOpen]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      event_time: `${hour}:${minute} ${period} ${timezone}`,
    }));
  }, [hour, minute, period, timezone]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-7xl border border-gray-300 flex flex-col h-[90vh]">
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-[0.4em] text-white">
            Event Configuration
          </h2>
          <button
            onClick={onClose}
            className="text-white border-2 border-white p-1"
          >
            <MdClose size={24} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(formData);
          }}
          className="flex flex-1 overflow-hidden"
        >
          {/* LEFT COLUMN */}
          <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 space-y-8 overflow-y-auto">
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                Event Format
              </label>
              <div className="flex border-2 border-gray-300 p-1 bg-white">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, format: "ONLINE" })}
                  className={`flex-1 py-2 text-[10px] font-black uppercase flex items-center justify-center gap-2 ${formData.format === "ONLINE" ? "bg-green-700 text-white" : "text-gray-400"}`}
                >
                  <MdDevices size={14} /> Online
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, format: "OFFLINE" })
                  }
                  className={`flex-1 py-2 text-[10px] font-black uppercase flex items-center justify-center gap-2 ${formData.format === "OFFLINE" ? "bg-green-700 text-white" : "text-gray-400"}`}
                >
                  <MdMap size={14} /> Offline
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                Event Status
              </label>
              <select
                className="w-full border-2 border-gray-300 p-3 text-xs font-black uppercase outline-none bg-white focus:border-green-700"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                Schedule Logistics
              </label>
              <input
                type="date"
                required
                className="w-full border-2 border-gray-300 p-3 text-xs font-bold outline-none focus:border-green-700 bg-white"
                value={formData.event_date}
                onChange={(e) =>
                  setFormData({ ...formData, event_date: e.target.value })
                }
              />

              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={hour}
                    onChange={(e) => setHour(e.target.value)}
                    className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
                      <option key={h} value={h < 10 ? `0${h}` : h}>
                        {h < 10 ? `0${h}` : h}
                      </option>
                    ))}
                  </select>
                  <select
                    value={minute}
                    onChange={(e) => setMinute(e.target.value)}
                    className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700"
                  >
                    {["00", "15", "30", "45"].map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700 bg-gray-100"
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="border-2 border-gray-300 p-2 text-xs font-bold outline-none focus:border-green-700 bg-gray-100"
                  >
                    <option value="IST">IST</option>
                    <option value="GMT">GMT</option>
                  </select>
                </div>
              </div>
            </div>

            <div
              onClick={() =>
                setFormData({ ...formData, isFeatured: !formData.isFeatured })
              }
              className="flex items-center gap-4 p-4 border-2 border-gray-300 bg-white cursor-pointer select-none"
            >
              <div
                className={`w-6 h-6 border-2 flex items-center justify-center ${formData.isFeatured ? "bg-green-700 border-green-700" : "bg-white border-gray-300"}`}
              >
                {formData.isFeatured && (
                  <MdCheck className="text-white" size={18} />
                )}
              </div>
              <span className="text-[11px] font-black uppercase tracking-widest">
                Featured Event
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-3/4 p-10 flex flex-col bg-white overflow-y-auto">
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="col-span-2">
                <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
                  Event Title
                </label>
                <input
                  required
                  className="w-full border-b-2 border-gray-200 pb-3 text-2xl font-black outline-none focus:border-green-700 uppercase"
                  placeholder="Global Chapter Online Meet..."
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
                  Location / Venue
                </label>
                <div className="relative">
                  <MdPlace className="absolute left-0 top-1 text-gray-400" />
                  <input
                    className="w-full border-b-2 border-gray-200 pl-6 pb-2 text-sm outline-none focus:border-green-700"
                    placeholder={
                      formData.format === "ONLINE"
                        ? "Zoom (Online)"
                        : "Enter Physical Address..."
                    }
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-black uppercase tracking-widest block mb-2">
                  Registration Link
                </label>
                <div className="relative">
                  <MdLink className="absolute left-0 top-1 text-gray-400" />
                  <input
                    className="w-full border-b-2 border-gray-200 pl-6 pb-2 text-sm font-mono text-blue-600 outline-none focus:border-green-700"
                    placeholder="https://zoom.us/..."
                    value={formData.link}
                    onChange={(e) =>
                      setFormData({ ...formData, link: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col min-h-[250px]">
              <label className="text-[11px] font-black uppercase tracking-widest block mb-3">
                Event Description
              </label>
              <textarea
                required
                className="flex-1 w-full border-2 border-gray-200 p-6 text-base font-medium outline-none resize-none leading-relaxed focus:border-green-700 font-serif bg-gray-50/30"
                placeholder="Describe the event goals..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="mt-8 flex justify-end gap-6">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-black uppercase text-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-700 text-white px-16 py-5 text-xs font-black uppercase tracking-[0.4em]"
              >
                Finalize Event
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventsModal;
