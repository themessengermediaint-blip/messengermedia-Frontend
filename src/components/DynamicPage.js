import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './DynamicPage.css';

const API_URL = process.env.REACT_APP_API_URL; // Use env variable

const DynamicPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [pageData, setPageData] = useState(null);
  const [relatedPages, setRelatedPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/pages/slug/${slug}`);
        setPageData(response.data.page);
        // Fetch related pages (e.g., all other pages for simplicity)
      const relatedResponse = await axios.get(`${API_URL}/api/pages`);
        // Filter out the current page from related pages
        setRelatedPages(relatedResponse.data.pages.filter(page => page.slug !== slug));
      } catch (err) {
        setError('Page not found');
        console.error('Error fetching page:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [slug]);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="not-found">{error}</p>;

  return (
    <div className="dynamic-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> &gt; <span>{pageData.title}</span>
      </div>

      {/* Main Content */}
      <div className="page-main">
        <h1 className="page-title">{pageData.heading}</h1>
        <div className="page-content" dangerouslySetInnerHTML={{ __html: pageData.content }} />
      </div>

      {/* Related Pages */}
      {relatedPages.length > 0 && (
        <div className="related-pages">
          <h2>Related Pages</h2>
          <div className="pages-grid">
            {relatedPages.map(page => (
              <Link to={`/${page.slug}`} key={page._id} className="related-card">
                <h3>{page.title}</h3>
                <p>{page.heading}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicPage;