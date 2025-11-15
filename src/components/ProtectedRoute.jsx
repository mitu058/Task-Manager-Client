import React from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Swal from 'sweetalert2';

const ProtectedRoute = ({ children }) => {
  // Check if the user is logged in by reading the cookies
  const user = JSON.parse(Cookies.get('user') || '{}');

  // If no user data is found in cookies, show SweetAlert warning and redirect
  if (!user.email) {
    Swal.fire({
      icon: 'warning',
      title: 'Access Denied',
      text: 'You must be logged in to access this page.',
      confirmButtonText: 'Ok'
    });
    return <Navigate to="/login" replace />;
  }

  // If user is logged in, render the protected content
  return children;
};

export default ProtectedRoute;
