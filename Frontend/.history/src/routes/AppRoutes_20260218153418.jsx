
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '../assets/theme.css';
import UserRegister from '../auth/UserRegister';
import UserLogin from '../auth/UserLogin';
import PartnerRegister from '../auth/PartnerRegister';
import PartnerLogin from '../auth/PartnerLogin';
import RegisterChoice from '../auth/RegisterChoice';


const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterChoice />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes
