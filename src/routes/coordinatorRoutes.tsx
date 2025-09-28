import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import LoadingSpinner from "../presentation/components/ui/LoadingSpinner";

// Componentes lazy definidos primero
const lazyComponents = {
  Horarios: lazy(() => import("../presentation/pages/coordinator/Schedule")),
  Asistencia: lazy(
    () => import("../presentation/pages/coordinator/Attendance")
  ),
};

// Definición centralizada
const coordinatorRouteDefinitions = [
  {
    path: "coordinator/horarios",
    title: "Gestión de Horarios",
    icon: "⏰",
    role: "coordinator",
    component: lazyComponents.Horarios,
  },
  {
    path: "coordinator/asistencia",
    title: "Registro de Asistencia",
    icon: "✅",
    role: "coordinator",
    component: lazyComponents.Asistencia,
  },
];

// Para navegación
const coordinatorRoutes = coordinatorRouteDefinitions.map(
  ({ path, title, icon, role }) => ({
    path,
    title,
    icon,
    role,
  })
);

// Para React Router
export const coordinatorRouterConfig: RouteObject[] =
  coordinatorRouteDefinitions.map(({ path, component: Component }) => ({
    path,
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <Component />
      </Suspense>
    ),
  }));

export default coordinatorRoutes;
