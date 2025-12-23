import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CategoryPage.css'; // New CSS file

const API_URL = process.env.REACT_APP_API_URL; // Use environment variable

const CategoryPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, [slug]);

  const fetchArticles = async () => {
    try {
      console.log('Fetching for slug:', slug); // DEBUG
   const response = await axios.get(`${API_URL}/api/articles/category/${slug}`);
      console.log('Articles response:', response.data); // DEBUG
      setArticles(response.data.articles);
    } catch (error) {
      console.error('Error:', error.response?.data); // DEBUG
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-state">Loading...</div>;

  const handleCardClick = (articleSlug) => {
    navigate(`/articledetails/${articleSlug}`);
  };

  return (
    <div className="page-container">
      <h1 className="category-header">
        {slug.replace(/-/g, ' ').toUpperCase()}
      </h1>
      <div className="content-wrapper">
        {articles.length === 0 ? (
          <p className="no-content">No articles in this category yet.</p>
        ) : (
          <div className="item-grid">
            {articles.map(article => (
              <div
                key={article._id}
                className="item-card"
                onClick={() => handleCardClick(article.slug)}
              >
                <div className="text-section">
                  <h3 className="item-title">{article.title}</h3>
                </div>
                {article.image ? (
                  <img
                src={`${API_URL}${article.image}`}
                    alt={article.title}
                    className="item-image"
                  />
                ) : (
                  <div className="item-image placeholder"></div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;