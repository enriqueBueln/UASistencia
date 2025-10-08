import { NavLink, useNavigate } from "react-router-dom";
import { adminRoutes } from "../../../routes/adminRoutes";
import coordinatorRoutes from "../../../routes/coordinatorRoutes";
import { GraduationCap, LogOut, User } from "lucide-react";
import { useAuthStore } from "../../../store/use_auth_store";

type NavbarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  userRole: "admin" | "coordinator" | "teacher";
};

const Navbar = ({ sidebarOpen, setSidebarOpen, userRole }: NavbarProps) => {
  const { currentUser, logout } = useAuthStore();

  const navigate = useNavigate();

  // Obtener rutas según el rol
  const getRoutesByRole = () => {
    switch (userRole) {
      case "admin":
        return adminRoutes;
      case "coordinator":
        return coordinatorRoutes;
      default:
        return [];
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  const routes = getRoutesByRole();
  return (
    // transition-transform duration-300 ease-in-out -translate-x-full lg:translate-x-0
    <>
      {/* Overlay para móvil */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 transform lg:translate-x-0 lg:static lg:inset-0
        transition duration-300 ease-in-out border-r border-gray-200 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* --- Top Section: Logo and Coordinator Info --- */}
          <div className="flex items-center space-x-3 mb-4 border-b border-gray-300 p-2">
            <div className="bg-blue-600 p-3 rounded-lg text-white">
              <GraduationCap size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 leading-none">
                UAsistencia
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-2 border-b border-gray-300">
            <div className="p-2 rounded-full text-blue-600 bg-gray-100">
              <User size={16} />
            </div>
            <div>
              <p className="text-sm text-gray-800 leading-none font-semibold">
                {currentUser?.first_name} {currentUser?.last_name}
              </p>
              <span className="text-xs text-gray-500">
                {currentUser?.rol_id === 1 ? "Administrador" : "Coordinador"}
              </span>
            </div>
          </div>

          {/* --- Main Navigation Links --- */}
          <nav className="flex-1 p-2 space-y-1">
            {routes.map((route) => (
              <li key={route.path}>
                <NavLink
                  to={route.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2  rounded-lg hover:bg-blue-200 transition-colors text-sm font-semibold ${
                      isActive ? "bg-blue-100 text-blue-800" : ""
                    }`
                  }
                >
                  <span className="mr-3">{route.icon}</span>
                  {route.title}
                </NavLink>
              </li>
            ))}
          </nav>

          {/* --- Bottom Section: Logout and Version --- */}
          <div className="p-4 border-t border-gray-200">
            <button
              className="w-full flex items-center justify-center p-3 text-red-500 rounded-lg border border-red-200 hover:bg-red-50 transition-colors duration-150 ease-in-out"
              onClick={handleLogout}
            >
              <LogOut size={20} className="mr-2" />
              <span className="font-semibold">Cerrar Sesión</span>
            </button>
            <p className="mt-3 text-center text-xs text-gray-400">
              Prof-Track v1.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
