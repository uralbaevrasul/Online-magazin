import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="text-blue-600 font-black text-xl tracking-tight">🛍 ShopZone</span>
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
          ← Bosh sahifaga qaytish
        </Link>
      </div>
    </nav>
  );
}