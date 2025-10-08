import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import LoadingSpinner from "../ui/LoadingSpinner";
import { useAuthStore } from "../../../store/use_auth_store";

const MainLayout = () => {
  const { currentUser, isLoading } = useAuthStore();

  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!isLoading && !currentUser) {
      navigate("/auth/login");
    }
  }, [currentUser, isLoading, navigate]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!currentUser) {
    return null;
  }

  return (
    <div className="flex h-screen  overflow-hidden">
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
// const getPageTitle = (pathname, role) => {
//   // Lógica para obtener título basado en la ruta actual
//   const routes = role === "admin" ? adminRoutes : coordinatorRoutes;
//   const currentRoute = routes.find((route) => pathname.includes(route.path));
//   return currentRoute?.title || "Dashboard";
// };

export default MainLayout;
