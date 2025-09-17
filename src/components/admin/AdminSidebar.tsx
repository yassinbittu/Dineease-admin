// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu } from "lucide-react";

// export default function AdminSidebar() {
//   const [open, setOpen] = useState(true);

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <aside
//         className={`${
//           open ? "w-64" : "w-16"
//         } bg-gradient-to-b from-red-500 to-yellow-500 text-white h-screen transition-all duration-300`}
//       >
//         {/* Toggle Button */}
//         <div className="flex items-center justify-between p-4">
//           <span className={`${open ? "block" : "hidden"} font-bold text-lg`}>
//             🍽️ Dineease
//           </span>
//           <button onClick={() => setOpen(!open)}>
//             <Menu />
//           </button>
//         </div>

//         {/* Menu Links */}
//         <nav className="flex flex-col gap-4 mt-6 px-4">
//           <Link
//             to="/admin/dashboard"
//             className="flex items-center gap-2 hover:bg-white/20 p-2 rounded-md"
//           >
//             📊 <span className={`${!open && "hidden"}`}>Dashboard</span>
//           </Link>

//           <Link
//             to="/admin/items"
//             className="flex items-center gap-2 hover:bg-white/20 p-2 rounded-md"
//           >
//             🍔 <span className={`${!open && "hidden"}`}>Items</span>
//           </Link>

//           {/* 🚫 Removed Add Item */}

//           <Link
//             to="/admin/settings"
//             className="flex items-center gap-2 hover:bg-white/20 p-2 rounded-md"
//           >
//             ⚙️ <span className={`${!open && "hidden"}`}>Settings</span>
//           </Link>
//         </nav>
//       </aside>
//     </div>
//   );
// }
