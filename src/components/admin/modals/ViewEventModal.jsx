// import React from "react";
// import {
//   MdClose,
//   MdLink,
//   MdEvent,
//   MdAccessTime,
//   MdPlace,
//   MdDevices,
//   MdMap,
// } from "react-icons/md";

// const ViewEventModal = ({ isOpen, onClose, data }) => {
//   if (!isOpen || !data) return null;

//   return (
//     <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
//       <div className="bg-white w-full max-w-7xl border border-gray-300 flex flex-col h-[85vh]">
//         {/* HEADER */}
//         <div className="px-8 py-5 bg-green-700 flex items-center justify-between text-white">
//           <div className="flex items-center gap-3">
//             <MdEvent size={24} />
//             <div>
//               <h2 className="text-sm font-black uppercase tracking-[0.4em]">
//                 Event Review
//               </h2>
//               <p className="text-[10px] text-green-100 font-bold uppercase tracking-widest">
//                 Public Schedule Verification
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="border-2 border-white p-1 hover:bg-white hover:text-green-700 transition-all"
//           >
//             <MdClose size={24} />
//           </button>
//         </div>

//         <div className="flex flex-1 overflow-hidden">
//           {/* LEFT COLUMN: METADATA */}
//           <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 space-y-8">
//             {/* STATUS BADGE - UPDATED WITH WIDE PADDING */}
//             <div className="space-y-2">
//               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                 Status
//               </label>
//               <div className="inline-block px-8 py-2 border-2 border-green-700 text-green-700 font-black text-xs uppercase tracking-[0.2em] bg-white">
//                 {data.status}
//               </div>
//             </div>

//             {/* FORMAT INDICATOR (Online/Offline) */}
//             <div className="space-y-2">
//               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                 Event Format
//               </label>
//               <div className="flex items-center gap-2 text-black font-black text-xs uppercase">
//                 {data.eventType === "Online" ? (
//                   <>
//                     <MdDevices size={18} className="text-blue-600" />
//                     <span>Digital / Online</span>
//                   </>
//                 ) : (
//                   <>
//                     <MdMap size={18} className="text-orange-600" />
//                     <span>In-Person / Offline</span>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* LOGISTICS */}
//             <div className="space-y-4 pt-6 border-t border-gray-200">
//               <div className="flex items-center gap-3">
//                 <MdEvent className="text-green-700" size={20} />
//                 <p className="text-sm font-bold uppercase text-gray-900">
//                   {data.date}
//                 </p>
//               </div>
//               <div className="flex items-center gap-3">
//                 <MdAccessTime className="text-green-700" size={20} />
//                 <p className="text-sm font-bold uppercase text-gray-900">
//                   {data.time}
//                 </p>
//               </div>
//               <div className="flex items-center gap-3">
//                 <MdPlace className="text-green-700" size={20} />
//                 <p className="text-sm font-bold uppercase text-gray-900 leading-tight">
//                   {data.location}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: CONTENT */}
//           <div className="w-3/4 p-12 flex flex-col bg-white overflow-y-auto">
//             <h1 className="text-4xl font-black text-black uppercase mb-8 pb-8 border-b-2 border-gray-100 leading-tight">
//               {data.title}
//             </h1>

//             {/* DYNAMIC LINK BOX */}
//             {data.zoomLink && (
//               <div className="mb-10 p-5 bg-blue-50 border-l-4 border-blue-600 flex items-center justify-between shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className="bg-blue-600 p-2 text-white">
//                     <MdLink size={20} />
//                   </div>
//                   <div>
//                     <p className="text-[10px] font-black text-blue-900/40 uppercase tracking-widest">
//                       {data.eventType === "Online"
//                         ? "Meeting Access Link"
//                         : "Resource Link"}
//                     </p>
//                     <p className="text-sm font-mono text-blue-700 font-bold truncate max-w-md">
//                       {data.zoomLink}
//                     </p>
//                   </div>
//                 </div>
//                 <a
//                   href={data.zoomLink}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="bg-blue-600 text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-md"
//                 >
//                   Open Link
//                 </a>
//               </div>
//             )}

//             <div className="flex-1">
//               <label className="text-[11px] font-black text-green-700 uppercase tracking-widest mb-4 block">
//                 Event Overview & Description
//               </label>
//               <div className="text-xl font-medium text-gray-800 leading-relaxed font-serif whitespace-pre-wrap italic border-l-2 border-gray-100 pl-6">
//                 {data.description}
//               </div>
//             </div>

//             <div className="mt-12 flex justify-end">
//               <button
//                 onClick={onClose}
//                 className="bg-black text-white px-16 py-4 text-xs font-black uppercase tracking-[0.4em] hover:bg-gray-900 transition-all"
//               >
//                 Close Registry
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewEventModal;

import React from "react";
import {
  MdClose,
  MdLink,
  MdEvent,
  MdAccessTime,
  MdPlace,
  MdDevices,
  MdMap,
  MdInfoOutline,
  MdPerson,
  MdHistory,
} from "react-icons/md";

const ViewEventModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  // Helper to format the MySQL ISO date to a clean string
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white w-full max-w-7xl border border-gray-300 flex flex-col h-[85vh]">
        {/* HEADER */}
        <div className="px-8 py-5 bg-green-700 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <MdEvent size={24} />
            <div>
              <h2 className="text-sm font-black uppercase tracking-[0.4em]">
                Event Review
              </h2>
              <p className="text-[10px] text-green-100 font-bold uppercase tracking-widest">
                Registry ID: {data.id}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="border-2 border-white p-1 hover:bg-white hover:text-green-700 transition-all"
          >
            <MdClose size={24} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* LEFT COLUMN: METADATA */}
          <div className="w-1/4 p-10 bg-gray-50 border-r border-gray-200 space-y-8 overflow-y-auto">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Current Status
              </label>
              <div
                className={`inline-block px-8 py-2 border-2 font-black text-xs uppercase tracking-[0.2em] bg-white ${data.status === "PUBLISHED" ? "border-green-700 text-green-700" : "border-gray-400 text-gray-400"}`}
              >
                {data.status}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Event Format
              </label>
              <div className="flex items-center gap-2 text-black font-black text-xs uppercase">
                {data.format === "ONLINE" ? (
                  <>
                    {" "}
                    <MdDevices size={18} className="text-blue-600" />{" "}
                    <span>Digital / Online</span>{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    <MdMap size={18} className="text-orange-600" />{" "}
                    <span>In-Person / Offline</span>{" "}
                  </>
                )}
              </div>
            </div>

            {/* LOGISTICS SECTION */}
            <div className="space-y-4 pt-6 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <MdEvent className="text-green-700 mt-1" size={20} />
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase">
                    Scheduled Date
                  </p>
                  <p className="text-sm font-bold uppercase text-gray-900">
                    {formatDate(data.event_date)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MdAccessTime className="text-green-700 mt-1" size={20} />
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase">
                    Local Time
                  </p>
                  <p className="text-sm font-bold uppercase text-gray-900">
                    {data.event_time}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MdPlace className="text-green-700 mt-1" size={20} />
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase">
                    Location / Venue
                  </p>
                  <p className="text-sm font-bold uppercase text-gray-900 leading-tight">
                    {data.location}
                  </p>
                </div>
              </div>
            </div>

            {/* AUDIT INFO */}
            <div className="pt-6 border-t border-gray-200 space-y-3">
              <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                <MdPerson size={14} /> Created By Admin
              </div>
              <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                <MdHistory size={14} /> Ref: {data.slug}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTENT */}
          <div className="w-3/4 p-12 flex flex-col bg-white overflow-y-auto">
            {/* FEATURED TAG */}
            {data.isFeatured === 1 && (
              <div className="mb-4">
                <span className="bg-yellow-400 text-black text-[10px] font-black px-4 py-1 uppercase tracking-tighter">
                  ★ Featured Event
                </span>
              </div>
            )}

            <h1 className="text-4xl font-black text-black uppercase mb-8 pb-8 border-b-2 border-gray-100 leading-tight">
              {data.title}
            </h1>

            {/* LINK BOX */}
            {data.link && (
              <div className="mb-10 p-5 bg-blue-50 border-l-4 border-blue-600 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-2 text-white">
                    {" "}
                    <MdLink size={20} />{" "}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-blue-900/40 uppercase tracking-widest">
                      Access URL
                    </p>
                    <p className="text-sm font-mono text-blue-700 font-bold truncate max-w-lg">
                      {data.link}
                    </p>
                  </div>
                </div>
                <a
                  href={data.link}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-blue-700"
                >
                  Join Event
                </a>
              </div>
            )}

            {/* DESCRIPTION */}
            <div className="flex-1">
              <label className="text-[11px] font-black text-green-700 uppercase tracking-widest mb-4 block flex items-center gap-2">
                <MdInfoOutline /> Detailed Description
              </label>
              <div className="text-xl font-medium text-gray-800 leading-relaxed font-serif whitespace-pre-wrap italic border-l-2 border-gray-100 pl-6">
                {data.description}
              </div>
            </div>

            <div className="mt-12 flex justify-end">
              <button
                onClick={onClose}
                className="bg-black text-white px-16 py-4 text-xs font-black uppercase tracking-[0.4em] hover:bg-gray-900 transition-all"
              >
                Close Registry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEventModal;
