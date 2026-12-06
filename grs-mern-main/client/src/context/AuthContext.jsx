import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null); // 'student' or 'admin'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('token');
                const storedRole = localStorage.getItem('role');
                const rawUser = localStorage.getItem('user');
                const storedUser = rawUser ? JSON.parse(rawUser) : null;

                if (token && storedRole && storedUser) {
                    setUser(storedUser);
                    setRole(storedRole);
                }
            } catch (err) {
                localStorage.removeItem('token');
                localStorage.removeItem('role');
                localStorage.removeItem('user');
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = (token, userData, userRole) => {
        localStorage.setItem('token', token);
        localStorage.setItem('role', userRole);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setRole(userRole);
    };

    const updateUser = (updatedData) => {
        setUser((prev) => {
            const updated = { ...prev, ...updatedData };
            localStorage.setItem('user', JSON.stringify(updated));
            return updated;
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
        setUser(null);
        setRole(null);
    };

    return (
        <AuthContext.Provider value={{ user, role, login, logout, updateUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
