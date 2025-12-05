import React, { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaShoppingBag, FaTimes } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';

const navItems = [
  { path: '/', label: 'Furniture' },
  { path: '/shop', label: 'Shop' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];

const NavItems = ({ toggleMenu }) => (
  <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8 text-lg">
    {navItems.map((item, index) => (
      <li key={index} onClick={toggleMenu}>
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            isActive
              ? 'text-primary font-bold transition-colors duration-300'
              : 'hover:text-primary transition-colors duration-300'
          }
        >
          {item.label}
        </NavLink>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const { cartCount } = useContext(CartContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
        isScrolled ? 'bg-white shadow-md text-black' : 'bg-transparent text-white'
      }`}
    >
      <nav className="max-w-screen-2xl mx-auto py-6 px-4 flex justify-between items-center relative">
        <NavLink to="/" className="font-bold text-2xl">
          Risat
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* Cart Icon */}
        <div className="hidden md:block relative cursor-pointer">
          <FaShoppingBag className="text-xl" />
          {cartCount > 0 && (
            <span className="absolute top-0 -right-3 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cartCount}
            </span>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-90 flex flex-col items-center justify-center space-y-8 text-white transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <NavItems toggleMenu={toggleMenu} />
          <div className="relative cursor-pointer">
            <FaShoppingBag className="text-2xl" />
            {cartCount > 0 && (
              <span className="absolute top-0 -right-3 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
