import React from 'react'
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
            <Route path='/' element={<h1>Home</h1>} />
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
