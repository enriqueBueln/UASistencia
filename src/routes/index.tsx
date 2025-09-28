import { lazy } from "react";

// Layouts
const MainLayout = lazy(
  () => import("../presentation/components/layout/MainLayout")
);
const AuthLayout = lazy(
  () => import("../presentation/components/layout/AuthLayout")
);

// Páginas de Auth
const Login = lazy(() => import("../presentation/pages/auth/Login"));
const Register = lazy(() => import("../presentation/pages/auth/Register"));

// Páginas compartidas
const Dashboard = lazy(() => import("../presentation/pages/shared/Dashboard"));

// Importar rutas específicas por rol
import { adminRouterConfig } from "./adminRoutes";
import coordinatorRoutes from "./coordinatorRoutes";

export const routes = [
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Login />,
        title: "Iniciar Sesión",
      },
      {
        path: "register",
        element: <Register />,
        title: "Registrarse",
      },
    ],
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        title: "Dashboard",
      },
      // Rutas de admin (se fusionarán dinámicamente)
      ...adminRouterConfig,
      // Rutas de coordinador (se fusionarán dinámicamente)
      ...coordinatorRoutes,
    ],
  },
];
