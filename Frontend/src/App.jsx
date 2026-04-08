import { Routes } from 'react-router-dom'
import './App.css'
import './assets/auth.css';
import React from 'react'
import Router from './routes/AppRoutes'

import { AuthProvider } from './context/AuthContext';

function App() {

  return (
    <AuthProvider>
      <Router /> 
    </AuthProvider>
  )
}

export default App
