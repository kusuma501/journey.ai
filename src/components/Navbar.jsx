import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Create Trip", path: "/create-trip" },
    { name: "My Trips", path: "/my-trips" },
    { name: "AI Chat", path: "/chat" },
  ];

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md border-b border-gray-200">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600">Journey.ai</h1>

      {/* Navigation Links */}
      <div className="flex gap-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-lg font-medium hover:text-blue-600 transition-colors duration-300 ${
              location.pathname === item.path
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-700"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
