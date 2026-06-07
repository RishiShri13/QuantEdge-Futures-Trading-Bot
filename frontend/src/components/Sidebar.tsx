import { Link } from "react-router-dom";
import {
  Home,
  LayoutDashboard,
  BarChart3,
  ClipboardList,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 min-h-screen p-6 border-r border-slate-800 flex flex-col">

      {/* LOGO SECTION */}
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center font-bold text-black">
            Q
          </div>

          <div>
            <h1 className="text-xl font-bold">
              QuantEdge Futures
            </h1>

            <p className="text-xs text-slate-400">
              AI Trading Platform
            </p>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <ul className="space-y-5 text-slate-300 flex-1">

        <li>
          <Link
            to="/landing"
            className="flex items-center gap-3 hover:text-white"
          >
            <Home size={18} />
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/dashboard"
            className="flex items-center gap-3 hover:text-white"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/analytics"
            className="flex items-center gap-3 hover:text-white"
          >
            <BarChart3 size={18} />
            Analytics
          </Link>
        </li>

        <li>
          <Link
            to="/orders"
            className="flex items-center gap-3 hover:text-white"
          >
            <ClipboardList size={18} />
            Orders
          </Link>
        </li>

        <li>
          <Link
            to="/settings"
            className="flex items-center gap-3 hover:text-white"
          >
            <Settings size={18} />
            Settings
          </Link>
        </li>
      </ul>

  
    </aside>
  );
}

export default Sidebar;