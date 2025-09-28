import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../ui/LoadingSpinner';
import { useAuth } from '../../../context/AuthContext';

const AuthLayout = () => {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    // Si ya está autenticado, redirige al dashboard
    useEffect(() => {
        if (!isLoading && user) {
            navigate('/');
        }
    }, [user, isLoading, navigate]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    // Renderiza el contenido de autenticación (login, registro, etc.)
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <main className="w-full max-w-md p-8 bg-white rounded shadow">
                <Outlet />
            </main>
        </div>
    );
};

export default AuthLayout;
