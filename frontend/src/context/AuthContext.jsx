import { createContext, useEffect, useState } from "react";

import API from "../services/api";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    // CHECK USER
    const checkUser = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const res = await API.get("/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setUser(res.data);
        } catch (error) {
            localStorage.removeItem("token");
        }

        setLoading(false);
    };

    useEffect(() => {
        checkUser();
    }, []);

    // LOGIN
    const login = async (formData) => {
        const res = await API.post(
            "/auth/login",
            formData
        );

        localStorage.setItem("token", res.data.token);

        setUser(res.data.user);
    };

    // REGISTER
    const register = async (formData) => {
        const res = await API.post(
            "/auth/register",
            formData
        );

        localStorage.setItem("token", res.data.token);

        setUser(res.data.user);
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("token");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;