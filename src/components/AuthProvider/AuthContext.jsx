"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "../utils/axiosInstance";

export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUser = useCallback(async () => {
    try {
      const response = await axiosInstance.get("/auth/me");

      if (response?.data?.success) {
        const userData = response.data.data;
        setUser(userData);
        return userData;
      }

      setUser(null);
      return null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getUser();
  }, [getUser]);


  const hasRole = useCallback(
    (allowedRoles) => {
      if (!user) return false;
      const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
      return roles.includes(user.role);
    },
    [user],
  );

  const logout = useCallback(async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } finally {
      localStorage.removeItem("accessToken");
      setUser(null);
      router.replace("/login");
      router.refresh();
    }
  }, [router]);

  const authInfo = useMemo(
    () => ({
      user,
      setUser,
      role: user?.role || null,
      loading,
      isAuthenticated: !!user,
      getUser,
      logout,
      hasRole,
    }),
    [user, loading, getUser, logout, hasRole],
  );

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
