import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons'; // Import brands icons
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <ul className="footer-links">
            <li><Link to="/aboutus">About Messenger Media</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li>
              <FontAwesomeIcon icon={faEnvelope} /> 
              <a href="mailto:info@messengermedia.com">themessengermedia.int@gmail.com</a>
            </li>
            <li>
              <FontAwesomeIcon icon={faPhone} /> 
              <a href="tel:+1234567890">+91 8608941858</a>
            </li>
            <li>
              <FontAwesomeIcon icon={faMapMarkerAlt} /> 
              unknown
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-social">
            <a href="https://x.com/TheMesseger22?t=dIptc7OIRK0Uo9zp-qCMKg&s=08" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faTwitter} /> Twitter
            </a>
            <a href="https://instagram.com/messengermedia" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} /> Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Messenger Media. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;