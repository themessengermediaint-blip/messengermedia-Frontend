import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { auth, googleProvider, signInWithPopup, signOut } from './firebase';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faGoogle } from '@fortawesome/free-brands-svg-icons'; // Import Google icon

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      console.log("Auth state changed:", user);
      setUser(user);
      if (!user) setShowLogout(false); // Hide logout button when user logs out
    });
    return unsubscribe;
  }, []);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      console.log("Login successful, user:", auth.currentUser);
      const email = auth.currentUser.email;
      // Redirect based on email
      if (email === 'themessengermedia.int@gmail.com') {
        navigate('/admin-dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error("Error logging in with Google:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Logout successful");
      setShowLogout(false); // Ensure logout button hides after logout
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  // Extract name from email if displayName is not available
  const getDisplayName = () => {
    if (user?.displayName) return user.displayName;
    if (user?.email) return user.email.split('@')[0]; // Fallback to username before @
    return 'User';
  };

  return (
    <nav
      style={{
        backgroundColor: '#800000',
        color: '#FFFFFF',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        fontFamily: "'Franklin Gothic Demi', sans-serif",
        height: '70px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginLeft: '20px',
        }}
      >
        <img
          src="/logo.jpg"
          alt="Logo"
          style={{
            width: '40px',
            height: '40px',
            marginRight: '10px',
          }}
        />
        <Link
          to="/"
          style={{
            color: '#FFFFFF',
            textDecoration: 'none',
            fontSize: '1.5em',
            fontWeight: 'bold',
            fontFamily: "'Franklin Gothic Demi', sans-serif",
          }}
        >
          Messenger Media
        </Link>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginRight: '20px',
          position: 'relative',
        }}
      >
        {user ? (
          <div style={{ position: 'relative' }}>
            <span
              style={{
                color: '#FFFFFF',
                cursor: 'pointer',
                padding: '8px 15px',
                borderRadius: '4px',
                backgroundColor: '#600000',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontFamily: "'Franklin Gothic Demi', sans-serif",
                maxWidth: '250px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              onClick={() => setShowLogout(!showLogout)}
              title={user.email}
            >
              <FontAwesomeIcon icon={faUser} />
              {getDisplayName()}
            </span>
            {showLogout && (
              <button
                onClick={handleLogout}
                style={{
                  background: '#800000',
                  color: '#FFFFFF',
                  border: 'none', // Ensure 'none' is quoted
                  padding: '8px 15px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '5px',
                  fontFamily: "'Franklin Gothic Demi', sans-serif",
                  zIndex: 1001,
                }}
              >
                Logout
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={handleGoogleLogin}
            style={{
              background: 'none',
              border: '2px solid #ccbebe56',
              color: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '1em',
              fontFamily: "'Franklin Gothic Demi', sans-serif",
            }}
          >
            <FontAwesomeIcon icon={faGoogle} /> Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;