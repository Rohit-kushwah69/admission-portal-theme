import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Header from './components/Header'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Footer from './components/Footer'
import Contact from './components/pages/Contact'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <div>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />


        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
