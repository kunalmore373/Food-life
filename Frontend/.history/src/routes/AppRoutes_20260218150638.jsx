import React from 'react'
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
            <Route path='/' element={<UserRegister />} />
            <Route path='/login' element={<UserLogin />} />
             <Route path='/home' element={<Home />} />
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
