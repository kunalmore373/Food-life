
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '../assets/theme.css';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '../pages/auth/UserLogin';
import PartnerRegister from '../pages/auth/PartnerRegister';
import PartnerLogin from '../pages/auth/PartnerLogin';
import Home from '../pages/general/home';
import Saved from '../pages/general/saved';
import UserProfile from '../pages/general/UserProfile';
import CreateFoodPartner from '../pages/food-partner/createFoodPartner'
import Profile from '../pages/food-partner/profile';

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user, foodPartner, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;

  if (role === 'any' && !user && !foodPartner) {
    return <Navigate to="/user/login" />;
  }

  if (role === 'user' && !user) {
    return <Navigate to="/user/login" />;
  }
  
  if (role === 'partner' && !foodPartner) {
    return <Navigate to="/food-partner/login" />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<ProtectedRoute role="any"><Home/></ProtectedRoute>} />
        <Route path='/saved' element={<ProtectedRoute role="user"><Saved/></ProtectedRoute>} />
        <Route path='/profile' element={<ProtectedRoute role="user"><UserProfile/></ProtectedRoute>} />
        <Route path='/create-food' element={<ProtectedRoute role="partner"><CreateFoodPartner /></ProtectedRoute>} />
        <Route path='/food-partner/:id' element={<Profile />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes
