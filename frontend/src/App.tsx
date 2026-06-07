import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";

import Sidebar from "./components/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* LANDING */}
        <Route path="/landing" element={<Landing />} />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <div className="min-h-screen bg-slate-950 text-white flex">
              <Sidebar />
              <main className="flex-1 p-8">
                <Dashboard />
              </main>
            </div>
          }
        />

        {/* ANALYTICS */}
        <Route
          path="/analytics"
          element={
            <div className="min-h-screen bg-slate-950 text-white flex">
              <Sidebar />
              <main className="flex-1 p-8">
                <Analytics />
              </main>
            </div>
          }
        />

        {/* ORDERS */}
        <Route
          path="/orders"
          element={
            <div className="min-h-screen bg-slate-950 text-white flex">
              <Sidebar />
              <main className="flex-1 p-8">
                <Orders />
              </main>
            </div>
          }
        />

        {/* SETTINGS */}
        <Route
          path="/settings"
          element={
            <div className="min-h-screen bg-slate-950 text-white flex">
              <Sidebar />
              <main className="flex-1 p-8">
                <Settings />
              </main>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;