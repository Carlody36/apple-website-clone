import React from 'react'
import apple from "../assets/apple.svg"; 
import cart from "../assets/cart.svg"; 
import search from "../assets/search.svg"; 

const Navbar = () => {
  return (
    <header>
      <nav className="bg-black text-white flex items-center justify-between px-6 py-8">
        
        {/* Apple logo */}
        <div  >
          <img src={apple} alt="Apple Logo" className="w-6 h-auto" /> 
        </div>

        {/* Navigation links */}
        <ul className="flex items-center gap-6">
          {[
            { label: 'Store' },
            { label: 'Mac' },
            { label: 'iPhone' },
            { label: 'Watch' },
            { label: 'Vision' },
            { label: 'AirPods' },
          ].map(({ label }) => (
            <li key={label} className="hidden md:block">
              <a href={label} className="hover:text-gray-400">{label}</a>
            </li>
          ))}
</ul>
          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center">
              <img src={search} alt="Search" className="w-5 h-auto" />
            </button>
            <button >
              <img src={cart} alt="Cart" className="w-5 h-auto" />
            </button>
          </div>
        
      </nav>
    </header>
  )
}

export default Navbar
