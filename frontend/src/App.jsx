import React from 'react'
import Login from './pages/Auth/Login.jsx';
import Signup from './pages/Auth/Signup.jsx';
import Home from './pages/Dashboard/Home.jsx';
import Income from './pages/Dashboard/Income.jsx';
import Expense from './pages/Dashboard/Expense.jsx';


import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";
import Category from './pages/Dashboard/Category.jsx';


function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Home />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expense" element={<Expense />} />
          <Route path="/categories" element={<Category/>} />



        </Routes>
      </Router>
    </div>
  )
}

export default App;

const Root = () => {
  const isAuthenticated = document.cookie.split(";").some(cookie => cookie.trim().startsWith("sid="));
  return isAuthenticated
    ? <Navigate to="/dashboard" /> : <Navigate to="/login" /> 
    // : <Navigate to="/login" />;
};

