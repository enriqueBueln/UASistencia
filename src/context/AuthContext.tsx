import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar autenticación al cargar la app
    const checkAuth = async () => {
      // try {
      //   const token = localStorage.getItem('authToken');
      //   if (token) {
      //     // Aquí iría la verificación con tu backend
      //     const userData = await verifyToken(token);
      //     setUser(userData);
      //   }
      // } catch (error) {
      //   localStorage.removeItem('authToken');
      // } finally {
      //   setIsLoading(false);
      // }
      pruebaLogin();
    };

    checkAuth();
  }, []);

  const pruebaLogin = async () => {
    // Simulación de login para pruebas
    const demoUser = {
      id: 1,
      name: 'Usuario Demo',
      email: 'demo@prepa.edu',
      role: 'coordinator', // o 'coordinator'
      programa: 'Preparatoria Escolarizada'
    };
    setUser(demoUser);
    setIsLoading(false);
    localStorage.setItem('authToken', 'demo-token');
  }

  const login = async (email, password) => {
    // Lógica de login
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      setUser(data.user);
      localStorage.setItem('authToken', data.token);
      return { success: true };
    } else {
      return { success: false, error: 'Credenciales inválidas' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
  };

  const value = {
    user,
    isLoading,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Función simulada de verificación de token
const verifyToken = async (token) => {
  // En una app real, esto verificaría con el backend
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: 'Usuario Demo',
        email: 'demo@prepa.edu',
        role: 'admin', // o 'coordinator'
        programa: 'Preparatoria Escolarizada'
      });
    }, 1000);
  });
};