// Updated Header.js
import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Header.css';

const API_URL = process.env.REACT_APP_API_URL; // Use environment variable

const Header = () => {
  const navigate = useNavigate();
  const navRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerItems, setHeaderItems] = useState([]); // State for dynamic header items

  // Fetch dynamic header items from backend
  useEffect(() => {
    const fetchHeaderItems = async () => {
      try {
       const response = await axios.get(`${API_URL}/api/pages`);
        setHeaderItems(response.data.pages);
      } catch (error) {
        console.error('Error fetching header items:', error);
      }
    };
    fetchHeaderItems();
  }, []);

  // Scroll functions for arrows
  const scrollLeft = () => {
    if (navRef.current) {
      navRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (navRef.current) {
      navRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  // Handle scroll to hide/show header only at top
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down and past 50px
        setIsVisible(false);
      } else if (currentScrollY === 0) {
        // Only show header when scrolled back to the top
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`header ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="header-container">
        <button className="scroll-arrow scroll-left" onClick={scrollLeft}>
          ←
        </button>
        <nav className="nav-desktop" ref={navRef}>
          <ul className="nav-list">
            <li className="nav-item">
              <span onClick={() => navigate('/')}>Home</span>
            </li>
            {headerItems.map((item) => (
              <li key={item._id} className="nav-item">
                <span onClick={() => navigate(`/${item.slug}`)}>{item.title}</span>
              </li>
            ))}
          </ul>
        </nav>
        <button className="scroll-arrow scroll-right" onClick={scrollRight}>
          →
        </button>
      </div>
    </header>
  );
};

export default Header;