import React, { createContext, useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [foodPartner, setFoodPartner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        // Try user session first
        const userRes = await axiosInstance.get('/auth/user/me');
        if (userRes.data?.user) {
            setUser(userRes.data.user);
        }
      } catch (err) {
        // If user fails, try partner
        try {
            const partnerRes = await axiosInstance.get('/auth/foodpartner/me');
            if (partnerRes.data?.foodPartner) {
                setFoodPartner(partnerRes.data.foodPartner);
            }
        } catch (err2) {
            // No session
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, []);

  const logout = async (type) => {
    try {
        if (type === 'user') {
            await axiosInstance.get('/auth/user/logout');
            setUser(null);
        } else {
            await axiosInstance.get('/auth/foodpartner/logout');
            setFoodPartner(null);
        }
    } catch (error) {
        console.error("Logout failed", error);
    }
  }

  return (
    <AuthContext.Provider value={{ user, setUser, foodPartner, setFoodPartner, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
