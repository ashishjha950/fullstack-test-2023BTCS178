import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
  import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className='bg-green-100/50'>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>} />
        </Routes>
        <Footer/>
      </Router>
      <ToastContainer
      position="top-left"
      autoClose={1000}
      theme="colored"
      closeOnClick={true}
      />
    </div>
  )
}

export default App 