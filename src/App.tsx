import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { initializeStore, getClientAuth, getAdminAuth } from './store';

import Login from './pages/Login';
import Register from './pages/Register';
import OTPVerify from './pages/OTPVerify';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminListing from './pages/admin/AdminListing';
import AdminOrders from './pages/admin/AdminOrders';
import AdminClients from './pages/admin/AdminClients';
import AdminColleague from './pages/admin/AdminColleague';
import AdminAccess from './pages/admin/AdminAccess';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const auth = getClientAuth();
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AdminProtectedRoute({ children }: { children: ReactNode }) {
  const auth = getAdminAuth();
  if (!auth.isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }
  return <>{children}</>;
}

function App() {
  useEffect(() => {
    initializeStore();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/login.php" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register.php" element={<Navigate to="/register" replace />} />
        <Route path="/otp" element={<OTPVerify />} />
        <Route path="/OTP.php" element={<Navigate to="/otp" replace />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/index.php" element={<Navigate to="/" replace />} />
        <Route
          path="/product/:productId"
          element={
            <ProtectedRoute>
              <ProductDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route path="/cart.php" element={<Navigate to="/cart" replace />} />

        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/listing"
          element={
            <AdminProtectedRoute>
              <AdminListing />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <AdminProtectedRoute>
              <AdminOrders />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/clients"
          element={
            <AdminProtectedRoute>
              <AdminClients />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/colleague"
          element={
            <AdminProtectedRoute>
              <AdminColleague />
            </AdminProtectedRoute>
          }
        />
        <Route path="/admin/give_admin_access" element={<Navigate to="/admin/give-access" replace />} />
        <Route
          path="/admin/give-access"
          element={
            <AdminProtectedRoute>
              <AdminAccess />
            </AdminProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
