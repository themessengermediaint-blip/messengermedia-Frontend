import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { auth } from './firebase';

const ProtectedRoute = () => {
  const user = auth.currentUser;

  if (!user) {
    // If not logged in, redirect to home
    return <Navigate to="/" replace />;
  }

  if (user.email !== 'themessengermedia.int@gmail.com') {
    // If logged in but wrong email, redirect to home
    return <Navigate to="/" replace />;
  }

  // If authenticated and correct email, allow access
  return <Outlet />;
};

export default ProtectedRoute;