
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '../assets/theme.css';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '../pages/auth/UserLogin';
import PartnerRegister from '../pages/auth/PartnerRegister';
import PartnerLogin from '../pages/auth/PartnerLogin';
import Home from '../pages/general/home';
import Saved from '../pages/general/saved';
import CreateFoodPartner from '../pages/food-partner/createFoodPartner'
import Profile from '../pages/food-partner/profile';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<Home/>} />
        <Route path='/saved' element={<Saved/>} />
        <Route path='/create-food' element={<CreateFoodPartner />} />
        <Route path='/food-partner/:id' element={<Profile />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes
