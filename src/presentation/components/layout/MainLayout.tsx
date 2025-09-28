import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation} from "react-router-dom";
import Navbar from "./Navbar";
import LoadingSpinner from "../ui/LoadingSpinner";
import { useAuth } from "../../../context/AuthContext";
import { adminRoutes } from "../../../routes/adminRoutes";
import coordinatorRoutes from "../../../routes/coordinatorRoutes";

const MainLayout = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth/login");
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* 1. Sidebar (Columna Izquierda) */}
      <Navbar
        userRole={"admin"} // Cambiar según el rol del usuario
        setSidebarOpen={setSidebarOpen}
        sidebarOpen={sidebarOpen}
      ></Navbar>

      {/* 2. Área de Contenido Principal (Columna Derecha) */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

// Función auxiliar para obtener el título de la página
const getPageTitle = (pathname, role) => {
  // Lógica para obtener título basado en la ruta actual
  const routes = role === "admin" ? adminRoutes : coordinatorRoutes;
  const currentRoute = routes.find((route) => pathname.includes(route.path));
  return currentRoute?.title || "Dashboard";
};

export default MainLayout;
