import React from 'react'   
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
            <Route path='/user/register' element={<UserRegister />} />
            
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
