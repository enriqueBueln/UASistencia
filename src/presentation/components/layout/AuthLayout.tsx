import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import LoadingSpinner from "../ui/LoadingSpinner";
import { useAuthStore } from "../../../store/use_auth_store";

const AuthLayout = () => {
  const { currentUser, isLoading } = useAuthStore();
  const navigate = useNavigate();

  // Si ya está autenticado, redirige al dashboard
  useEffect(() => {
    if (!isLoading && currentUser) {
      navigate("/");
    }
  }, [currentUser, isLoading, navigate]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Renderiza el contenido de autenticación (login, registro, etc.)
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <main className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl p-6 sm:p-8 md:p-12">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
