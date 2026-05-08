import Lookup from "./pages/Lookup";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Gpa from "./pages/Gpa";
import Feed from "./pages/Feed";


export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex bg-slate-950 text-white">

        {/* SIDEBAR */}
        <div className="w-64 bg-slate-900 p-5">
          <h1 className="text-2xl font-bold mb-8 text-blue-400">
            EEE Connect
          </h1>

          <nav className="space-y-4 text-gray-300">
            <Link to="/" className="block hover:text-white">Dashboard</Link>
            <Link to="/gpa" className="block hover:text-white">GPA Calculator</Link>
            <Link to="/lookup" className="block hover:text-white">
              Result Lookup</Link>
            <Link to="/feed" className="block hover:text-white">Social Feed</Link>
          </nav>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/gpa" element={<Gpa />} />
            <Route path="/lookup" element={<Lookup />} />
            <Route path="/feed" element={<Feed />} />

          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}