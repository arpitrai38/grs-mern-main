import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const LoginPortal = lazy(() => import('./pages/LoginPortal'));

// Student Pages
const StudentLogin = lazy(() => import('./pages/student/Login'));
const StudentRegister = lazy(() => import('./pages/student/Register'));
const StudentDashboard = lazy(() => import('./pages/student/Dashboard'));
const RaiseComplaint = lazy(() => import('./pages/student/RaiseComplaint'));

// Admin Pages
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const ManageEntities = lazy(() => import('./pages/admin/ManageEntities'));
const CollegeRegister = lazy(() => import('./pages/admin/CollegeRegister'));

// Profile Page (Student & Admin)
const Profile = lazy(() => import('./pages/Profile'));

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, role, loading } = useAuth();
    const location = useLocation();
    
    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'var(--primary)' }}>Loading System...</div>;
    }
    
    if (!user) {
        if (location.pathname.startsWith('/admin')) {
            return <Navigate to="/admin/login" replace />;
        }
        if (location.pathname.startsWith('/student')) {
            return <Navigate to="/student/login" replace />;
        }
        return <Navigate to="/login" replace />;
    }
    
    if (allowedRole && role !== allowedRole) {
        // Redirect to appropriate dashboard based on actual role
        const fallbackPath = role === 'superadmin'
            ? '/admin/manage-entities'
            : role === 'admin'
                ? '/admin/dashboard'
                : '/student/dashboard';
        return <Navigate to={fallbackPath} replace />;
    }
    
    return children;
};

// Public Layout with top Navbar
const MainLayout = ({ children }) => (
    <>
        <Navbar />
        {children}
    </>
);

// Authenticated Workspace Layout with Left Sidebar
const WorkspaceLayout = ({ children }) => (
    <Sidebar>{children}</Sidebar>
);

const AppRoutes = () => {
    return (
        <Router>
            <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'var(--primary)' }}>Loading Interface...</div>}>
                <Routes>
                    <Route path="/" element={<MainLayout><Home /></MainLayout>} />
                    
                    {/* Auth Routes */}
                    <Route path="/login" element={<MainLayout><LoginPortal /></MainLayout>} />
                    <Route path="/student/login" element={<MainLayout><StudentLogin /></MainLayout>} />
                    <Route path="/register" element={<MainLayout><StudentRegister /></MainLayout>} />
                    <Route path="/admin/login" element={<MainLayout><AdminLogin /></MainLayout>} />
                    <Route path="/register-college" element={<MainLayout><CollegeRegister /></MainLayout>} />
                    <Route path="/college/register" element={<MainLayout><CollegeRegister /></MainLayout>} />

                    {/* Student Protected Routes */}
                    <Route path="/student/dashboard" element={
                        <ProtectedRoute allowedRole="student">
                            <WorkspaceLayout><StudentDashboard /></WorkspaceLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/student/raise-complaint" element={
                        <ProtectedRoute allowedRole="student">
                            <WorkspaceLayout><RaiseComplaint /></WorkspaceLayout>
                        </ProtectedRoute>
                    } />

                    {/* Admin Protected Routes */}
                    <Route path="/admin/dashboard" element={
                        <ProtectedRoute allowedRole="admin">
                            <WorkspaceLayout><AdminDashboard /></WorkspaceLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/admin/manage-entities" element={
                        <ProtectedRoute allowedRole="superadmin">
                            <WorkspaceLayout><ManageEntities /></WorkspaceLayout>
                        </ProtectedRoute>
                    } />
                    
                    {/* Shared Protected Profile Route */}
                    <Route path="/profile" element={
                        <ProtectedRoute>
                            <WorkspaceLayout><Profile /></WorkspaceLayout>
                        </ProtectedRoute>
                    } />
                    
                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </Router>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
};

export default App;