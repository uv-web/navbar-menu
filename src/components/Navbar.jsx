import React from 'react'
import logo from '../assets/logo.svg'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-10 w-auto" />
    
        {/* Navigation Links inside one rounded box */}
        <div className="bg-gray-100 rounded-full px-6 py-2">
          <ul className="flex space-x-6 text-gray-700 font-medium">
            <Link to='/'>   <li className="cursor-pointer hover:text-blue-600">Home</li></Link>
            <Link to='/Product'>   <li className="cursor-pointer hover:text-blue-600">Product</li></Link>
            <Link to='/About'>   <li className="cursor-pointer hover:text-blue-600">About</li></Link>
            <Link to='/Contact'>   <li className="cursor-pointer hover:text-blue-600">Contact</li></Link>
          </ul>
        </div>

        {/* Button */}
        <button className="bg-blue-600 text-white px-6 py-2 rounded-full shadow hover:bg-blue-700 transition text-sm">
          Get Started
        </button>
        
    </div>
  )
}

export default Navbar
