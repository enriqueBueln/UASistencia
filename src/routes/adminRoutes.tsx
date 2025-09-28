import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import LoadingSpinner from "../presentation/components/ui/LoadingSpinner";
import {
  BookMarked,
  FileStack,
  School,
  Settings,
  UsersRound,
} from "lucide-react";
// Componentes lazy definidos primero
const lazyComponents = {
  Programas: lazy(() => import("../presentation/pages/admin/Programs")),
  CatalogoGlobal: lazy(
    () => import("../presentation/pages/admin/GlobalInformation")
  ),
  Usuarios: lazy(() => import("../presentation/pages/admin/Users")),
  ReportesGlobales: lazy(() => import("../presentation/pages/admin/Reports")),
  Configuracion: lazy(
    () => import("../presentation/pages/admin/Configuration")
  ),
};

// Definición centralizada
export const adminRouteDefinitions = [
  {
    path: "admin/programas",
    title: "Programas Académicos",
    icon: <School />,
    role: "admin",
    component: lazyComponents.Programas,
  },
  {
    path: "admin/catalogo",
    title: "Catálogo Global",
    icon: <BookMarked />,
    role: "admin",
    component: lazyComponents.CatalogoGlobal,
  },
  {
    path: "admin/usuarios",
    title: "Usuarios",
    icon: <UsersRound />,
    role: "admin",
    component: lazyComponents.Usuarios,
  },
  {
    path: "admin/reportes",
    title: "Reportes Globales",
    icon: <FileStack />,
    role: "admin",
    component: lazyComponents.ReportesGlobales,
  },
  {
    path: "admin/configuracion",
    title: "Configuración",
    icon: <Settings />,
    role: "admin",
    component: lazyComponents.Configuracion,
  },
];

// Para navegación
export const adminRoutes = adminRouteDefinitions.map(
  ({ path, title, icon, role }) => ({
    path,
    title,
    icon,
    role,
  })
);

// Para React Router
export const adminRouterConfig: RouteObject[] = adminRouteDefinitions.map(
  ({ path, component: Component }) => ({
    path,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Component />
      </Suspense>
    ),
  })
);

