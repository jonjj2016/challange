import { Navigate, Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Loader } from '../components/loader';

// import { useAuth } from 'contexts/auth-context';

export default function RequireAuth() {
    //   const { user, isLoading } = useAuth();
    const [user, setUser] = useState({
        name: 'John Doe',
        email: 'L2k4K@example.com',
        role: 'admin',
      });
    const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return (
      <Loader/>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
