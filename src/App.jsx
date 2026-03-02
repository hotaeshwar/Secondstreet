import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import CarFinder from './components/CarFinder'
import Calculator from './components/Calculator'
import CreditApplication from './components/CreditApplication'
import CarInventory from './components/Carinventory'
import AboutUs from './components/AboutUs'
import Footer from './components/Footer'
import Admin from './components/Admin'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  // Handle URL hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home' // Remove the '#' and default to 'home'
      setCurrentPage(hash)
    }

    // Check initial hash on mount
    handleHashChange()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Update hash when page changes
  const changePage = (page) => {
    window.location.hash = page
    setCurrentPage(page)
  }

  return (
    <div>
      {/* Only show Navbar if not on admin page */}
      {currentPage !== 'admin' && <Navbar setCurrentPage={changePage} />}

      {currentPage === 'home' && (
        <>
          <Home />
          <AboutUs />
          <CarInventory />
        </>
      )}
      {currentPage === 'carfinder' && <CarFinder />}
      {currentPage === 'inventory' && <CarInventory />}
      {currentPage === 'car-loan-calculator' && <Calculator />}
      {currentPage === 'credit-check' && <CreditApplication />}
      {currentPage === 'about' && <AboutUs />}
      {currentPage === 'admin' && <Admin />}

      {/* Only show Footer if not on admin page */}
      {currentPage !== 'admin' && <Footer />}
    </div>
  )
}

export default App