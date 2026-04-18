import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        const id = localStorage.getItem('id');
        const email = localStorage.getItem('email');

        if (token && role && id) {
            setUser({ id, role, email, token });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('id', data.id);
            localStorage.setItem('email', data.email);
            setUser(data);
            return { success: true };
        } catch (error) {
            console.error("Login Error:", error);
            if (error.response) {
                return { success: false, message: "Invalid email or password" };
            } else {
                return { success: false, message: "Server unreachable. Is the backend running?" };
            }
        }
    };

    const register = async (userData) => {
        try {
            await api.post('/auth/register', userData);
            return { success: true };
        } catch (error) {
            console.error("Registration Error:", error);
            if (error.response && error.response.status === 400) {
                 const serverMsg = error.response.data?.message;
                 return { success: false, message: serverMsg || "Invalid input. Please ensure your password is at least 6 characters and email is valid." };
            }
            return { success: false, message: "Registration failed. Server might be unreachable." };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('id');
        localStorage.removeItem('email');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
