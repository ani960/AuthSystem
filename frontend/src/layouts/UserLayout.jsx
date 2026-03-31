import { FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function UserLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      {/* Topbar */}
      <div className="bg-blue-600 text-white p-4 flex justify-between">
        <span>User Panel</span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Content */}
      <div className="p-6 bg-gray-100 min-h-screen">{children}</div>
    </div>
  );
}