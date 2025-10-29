import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Startups from './pages/Startups'
import Community from './pages/Community'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-silver-300">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
             <Route path="/products" element={<Products />} />
             <Route path="/startups" element={<Startups />} />
             <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App