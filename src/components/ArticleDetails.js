import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import './ArticleDetails.css';
import { auth } from '../firebase'; // Import auth from the same firebase config as Navbar.js

const API_URL = process.env.REACT_APP_API_URL; // Use env variable

const ArticleDetails = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categoryArticles, setCategoryArticles] = useState([]);
  const [showLoginAlert, setShowLoginAlert] = useState(false); // State for popup
  const location = useLocation();

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    try {
      console.log('Fetching article slug:', slug);
   const response = await axios.get(`${API_URL}/api/articles/${slug}`);
      console.log('Article response:', response.data);
      setArticle(response.data.article);
      if (response.data.article?.category?.slug) {
        await fetchCategoryArticles(response.data.article.category.slug);
      }
    } catch (error) {
      console.error('Error:', error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryArticles = async (categorySlug) => {
    try {
    const response = await axios.get(`${API_URL}/api/articles/category/${categorySlug}`);
      setCategoryArticles(response.data.articles.filter(a => a._id !== article?._id));
    } catch (error) {
      console.error('Error fetching category articles:', error);
    }
  };

  const downloadPDF = async () => {
    if (!article?.pdf) {
      alert('No PDF available for this article');
      return;
    }
    if (!auth.currentUser) {
      setShowLoginAlert(true); // Show login alert if not authenticated
      return;
    }
    try {
     const pdfUrl = `${API_URL}${article.pdf}`;
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = article.pdf.split('/').pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading PDF');
    }
  };

  const generatePDF = () => {
    if (!article) return;
    if (!auth.currentUser) {
      setShowLoginAlert(true); // Show login alert if not authenticated
      return;
    }
    const { jsPDF } = require('jspdf');
    const doc = new jsPDF();
    doc.text(article.title, 10, 10);
    doc.text(article.summary, 10, 20);
    const splitContent = doc.splitTextToSize(article.content, 180);
    doc.text(splitContent, 10, 30);
    doc.save(`${article.title.replace(/[^a-z0-9]/gi, '_')}_content.pdf`);
  };

  const handleCloseAlert = () => {
    setShowLoginAlert(false);
  };

  if (loading) return <div className="loading">Loading Article...</div>;
  if (!article) return <div className="not-found">Article not found</div>;

  const backLink = location.state?.from === 'home' ? '/' : `/category/${article.category.name}`;

  return (
    <div className="article-details-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to={backLink}>
          ← Back to {location.state?.from === 'home' ? 'Home' : article.category.name}
        </Link>
      </div>

      {/* Main Article */}
      <div className="article-main">
        <h1 className="article-title">{article.title}</h1>
        {article.image && (
          <img
          src={`${API_URL}${article.image}`}
            alt={article.title}
            style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
          />
        )}
        <p>{article.summary}</p>
        <div className="article-meta">
          <span>Category: {article.category.name}</span>
          <span>Published: {new Date(article.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="article-content">
          <p>{article.content}</p>
        </div>
        <div className="article-actions">
          {article.pdf ? (
            <button className="pdf-btn" onClick={downloadPDF}>
              📄 Download Uploaded PDF
            </button>
          ) : (
            <button className="pdf-btn" onClick={generatePDF}>
              📄 Generate PDF from Content
            </button>
          )}
        </div>
      </div>

      {/* Related Articles */}
      {categoryArticles.length > 0 && (
        <div className="related-articles">
          <h2>More in {article.category.name}</h2>
          <div className="articles-grid">
            {categoryArticles.slice(0, 3).map(relatedArticle => (
              <Link
                key={relatedArticle._id}
                to={`/article/${relatedArticle.slug}`}
                className="related-card"
              >
                {relatedArticle.image && (
                  <img
                   src={`${API_URL}${relatedArticle.image}`}
                    alt={relatedArticle.title}
                    className="related-image"
                  />
                )}
                <h3>{relatedArticle.title}</h3>
                <p>{relatedArticle.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Login Alert Popup */}
      {showLoginAlert && (
        <div className="popup-overlay" onClick={handleCloseAlert}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <h3>Please Log In</h3>
            <p>You need to log in to download the PDF. Click the login button in the navbar to proceed.</p>
            <button className="popup-close-btn" onClick={handleCloseAlert}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleDetails;