import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';


const API_URL = process.env.REACT_APP_API_URL; // Use environment variable

const ArticlePage = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    try {
      console.log('Fetching article slug:', slug); // DEBUG
     const response = await axios.get(`${API_URL}/api/articles/${slug}`);
      console.log('Article response:', response.data); // DEBUG
      setArticle(response.data.article);
    } catch (error) {
      console.error('Error:', error.response?.data); // DEBUG
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!article) return;
    const doc = new jsPDF();
    doc.text(article.title, 10, 10);
    doc.text(article.content, 10, 20);
    doc.save(`${article.title}.pdf`);
  };

  if (loading) return <div>Loading...</div>;
  if (!article) return <div>Article not found</div>;

  return (
    <div className="article-detail" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{article.title}</h1>
   {article.image && (
  <img 
  src={`${API_URL}${article.image}`}
    alt={article.title} 
    style={{ width: '100%', height: 'auto', borderRadius: '8px' }} 
  />
)}
      <p style={{ fontSize: '18px', lineHeight: '1.6' }}>{article.content}</p>
      <button className="download-btn" onClick={downloadPDF} style={buttonStyle}>
        Download PDF
      </button>
    </div>
  );
};

const buttonStyle = {
  background: '#800000', 
  color: 'white', 
  padding: '10px 20px', 
  border: 'none', 
  borderRadius: '4px', 
  cursor: 'pointer',
  marginTop: '20px'
};

export default ArticlePage;