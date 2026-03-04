import React from 'react'
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
            <Route path='/' element={<UserRegister />} />
            <Route path='/login' element={<UserLogin />} />
            <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
