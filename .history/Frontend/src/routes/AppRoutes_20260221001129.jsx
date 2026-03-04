
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import '../assets/theme.css';
import UserRegister from '../pages/auth/UserRegister';
import UserLogin from '<div styleName={} />
<pages></pages>/auth/UserLogin';
import PartnerRegister from '../auth/PartnerRegister';
import PartnerLogin from '../auth/PartnerLogin';
import Home from '../pages/general/home';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<Home/>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes
