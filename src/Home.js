// Home.js (🚀 FIXED HEADER SPACING!)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import './components/CategoryPage.css';


const API_URL = process.env.REACT_APP_API_URL; // Use environment variable

const Home = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedArticles();
  }, []);

  const fetchFeaturedArticles = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/articles/featured`);
      console.log('🔥 DEBUG:', response.data.articles);
      setArticles(response.data.articles);
    } catch (error) {
      console.error('❌ Error:', error.response?.data);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '100px 20px' }}>Loading...</div>;

  const handleCardClick = (articleSlug) => {
    navigate(`/articledetails/${articleSlug}`, { state: { from: 'home' } }); // Pass state
  };

  return (
    <div className="home-page">
      <Header />
      {/* Advertisement Banner */}
      <div className="ad-banner">
        <img
          src="https://wallpapercave.com/wp/wp5775138.jpg"
          alt="Advertisement Banner"
          className="ad-image"
        />
      </div>
      {/* 🚀 FIXED: Proper spacing below fixed header */}
      <div className="page-container" style={{ paddingTop: '60px' }}>
        <h1 className="category-header">FEATURED ARTICLES</h1>
        <div className="content-wrapper">
          {articles.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <h3>🚫 NO FEATURED ARTICLES</h3>
              <p><strong>Go to Admin → Click "Add to Home" on articles!</strong></p>
            </div>
          ) : (
            <div className="item-grid">
              {articles.map(article => (
                <div key={article._id} className="item-card" onClick={() => handleCardClick(article.slug)}>
                  <div className="text-section">
                    <h3 className="item-title">{article.title}</h3>
                  </div>
                  {article.image ? (
                    <img src={`${API_URL}${article.image}`} alt={article.title} className="item-image" />
                  ) : (
                    <div className="item-image placeholder"></div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;