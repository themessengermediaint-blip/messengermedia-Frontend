import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Sidebar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

const API_URL = process.env.REACT_APP_API_URL; // Use environment variable

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/categories`);
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Function to handle navigation and close sidebar
  const handleNavigation = (path) => {
    setIsOpen(false); // Close sidebar before navigating
    navigate(path);
  };

  return (
    <>
      {!isOpen && (
        <button className="toggle-btn" onClick={() => setIsOpen(true)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      )}
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">Menu</h3>
          {isOpen && (
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
          )}
        </div>
        <ul className="sidebar-menu">
          <li>
            <span onClick={() => handleNavigation('/aboutus')} className="menu-item">About us</span>
          </li>
          {categories.map((category) => (
            <li key={category._id}>
              <span onClick={() => handleNavigation(`/category/${category.slug}`)} className="menu-item">
                {category.name}
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;