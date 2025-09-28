import { Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { routes } from "./routes";
import LoadingSpinner from "./presentation/components/ui/LoadingSpinner";

const router = createBrowserRouter(routes);

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingSpinner />}>
        <RouterProvider router={router} />
      </Suspense>
    </AuthProvider>
  );
}

export default App;
