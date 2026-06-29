import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

// /me redirects to /profile/:currentUsername
export default function Me() {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-center"><Spinner /></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/profile/${user.username}`} replace />;
}
