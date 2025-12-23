// Updated AdminDashboard.js with dedicated section for managing header items (pages)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';
import { auth, signOut } from '../../firebase'; // Import signOut from firebase

const API_URL = process.env.REACT_APP_API_URL; // Define once at the top

const AdminDashboard = () => {
  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [pages, setPages] = useState([]); // New state for pages/header items
  const [selectedCategory, setSelectedCategory] = useState('');
  const [editingArticle, setEditingArticle] = useState(null);
  const [editingPage, setEditingPage] = useState(null); // New state for editing pages
  const [formData, setFormData] = useState({
    name: '', description: ''
  });
  
  const [articleForm, setArticleForm] = useState({
    title: '', summary: '', content: '', category: '', image: null, pdf: null
  });

  const [pageForm, setPageForm] = useState({ // New form for pages
    title: '', heading: '', content: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user || user.email !== 'themessengermedia.int@gmail.com') {
        navigate('/');
        alert('Access denied. Only themessengermedia.int@gmail.com can access the admin dashboard.');
      } else {
        fetchCategories();
        fetchPages(); // Fetch pages on load
      }
    });
    return unsubscribe;
  }, [navigate]);

  const fetchCategories = async () => {
    try {
    const response = await axios.get(`${API_URL}/api/categories`);
      setCategories(response.data.categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };


  // Logout handler
  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        await signOut(auth);
        alert('Logged out successfully!');
        navigate('/');
      } catch (error) {
        console.error('Logout error:', error);
        alert('Error logging out. Please try again.');
      }
    }
  };

  const fetchArticles = async (categorySlug) => {
    try {
 const response = await axios.get(`${API_URL}/api/articles/category/${categorySlug}?all=true`);
      setArticles(response.data.articles);
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
  };

  const fetchPages = async () => { // New function to fetch pages
    try {
     const response = await axios.get(`${API_URL}/api/pages`);
      setPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching pages:', error);
    }
  };

  // Category CRUD (unchanged)
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
 await axios.post(`${API_URL}/api/categories/create`, formData);
      fetchCategories();
      setFormData({ name: '', description: '' });
      alert('Category created successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Error creating category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure? This will delete all articles in this category!')) {
      try {
   await axios.delete(`${API_URL}/api/categories/${id}`);
        fetchCategories();
        setSelectedCategory('');
        setArticles([]);
        alert('Category deleted successfully!');
      } catch (error) {
        alert('Error deleting category');
      }
    }
  };

  // Article CRUD (unchanged)
  const handleArticleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' || name === 'pdf') {
      setArticleForm({ ...articleForm, [name]: files[0] });
    } else {
      setArticleForm({ ...articleForm, [name]: value });
    }
  };

  const handleArticleSubmit = async (e) => {
    e.preventDefault();
    
    const selectedCat = categories.find(cat => cat._id === articleForm.category);
    if (!selectedCat) {
      alert('Please select a category');
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append('title', articleForm.title);
    formDataToSend.append('summary', articleForm.summary);
    formDataToSend.append('content', articleForm.content);
    formDataToSend.append('category', selectedCat.slug);
    if (articleForm.image) formDataToSend.append('image', articleForm.image);
    if (articleForm.pdf) formDataToSend.append('pdf', articleForm.pdf);

    try {
      let response;
      if (editingArticle) {
      response = await axios.put(`${API_URL}/api/articles/${editingArticle._id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert('Article updated successfully!');
        setEditingArticle(null);
      } else {
      response = await axios.post(`${API_URL}/api/articles/create`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert('Article created successfully!');
      }
      
      setArticleForm({ title: '', summary: '', content: '', category: selectedCat._id, image: null });
      fetchArticles(selectedCat.slug);
    } catch (error) {
      console.error('Article Error:', error.response?.data);
      alert(error.response?.data?.error || 'Error saving article');
    }
  };

  const handleEditArticle = (article) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      summary: article.summary,
      content: article.content,
      category: article.category._id,
      image: null
    });
  };

  const handleDeleteArticle = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
    await axios.delete(`${API_URL}/api/articles/${id}`);
        alert('Article deleted successfully!');
        const selectedCat = categories.find(cat => cat._id === articleForm.category);
        if (selectedCat) fetchArticles(selectedCat.slug);
      } catch (error) {
        alert('Error deleting article');
      }
    }
  };

  const handleToggleFeatured = async (article) => {
    try {
    await axios.patch(`${API_URL}/api/articles/${article._id}/toggle-featured`);
      alert(`Article ${article.isFeatured ? 'removed from' : 'added to'} homepage!`);
      fetchArticles(categories.find(cat => cat._id === articleForm.category)?.slug);
    } catch (error) {
      alert('Error updating featured status');
    }
  };

  // New Page/Header Item CRUD
  const handlePageChange = (e) => {
    const { name, value } = e.target;
    setPageForm({ ...pageForm, [name]: value });
  };

  const handlePageSubmit = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (editingPage) {
  response = await axios.put(`${API_URL}/api/pages/${editingPage._id}`, pageForm);
        alert('Page updated successfully!');
        setEditingPage(null);
      } else {
response = await axios.post(`${API_URL}/api/pages/create`, pageForm);
        alert('Page created successfully!');
      }
      setPageForm({ title: '', heading: '', content: '' });
      fetchPages();
    } catch (error) {
      alert(error.response?.data?.error || 'Error saving page');
    }
  };

  const handleEditPage = (page) => {
    setEditingPage(page);
    setPageForm({
      title: page.title,
      heading: page.heading,
      content: page.content
    });
  };

  const handleDeletePage = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
     await axios.delete(`${API_URL}/api/pages/${id}`);
        alert('Page deleted successfully!');
        fetchPages();
      } catch (error) {
        alert('Error deleting page');
      }
    }
  };

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
      <div className="admin-container">
        {/* Categories Panel (unchanged) */}
        <div className="admin-panel categories-panel">
          <h2>📁 Categories</h2>
          <form onSubmit={handleCategorySubmit} className="form-group">
            <input
              type="text"
              placeholder="Category Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="2"
            />
            <button type="submit">Add Category</button>
          </form>

          <ul className="category-list">
            {categories.map(category => (
              <li key={category._id} className="category-item">
                <span>{category.name}</span>
                <button 
                  onClick={() => handleDeleteCategory(category._id)}
                  className="btn-danger"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Articles Panel (unchanged) */}
        <div className="admin-panel articles-panel">
          <h2>📰 Articles</h2>
          
          <div className="form-group">
            <select 
              value={articleForm.category} 
              onChange={(e) => {
                const catId = e.target.value;
                setArticleForm({ ...articleForm, category: catId });
                setSelectedCategory(catId);
                setEditingArticle(null);
                if (catId) {
                  const catSlug = categories.find(cat => cat._id === catId)?.slug;
                  if (catSlug) fetchArticles(catSlug);
                } else {
                  setArticles([]);
                }
              }}
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {articleForm.category && (
            <>
              <form onSubmit={handleArticleSubmit} className="article-form">
                <input
                  type="text"
                  name="title"
                  placeholder="Article Title"
                  value={articleForm.title}
                  onChange={handleArticleChange}
                  required
                />
                <textarea
                  name="summary"
                  placeholder="Summary"
                  value={articleForm.summary}
                  onChange={handleArticleChange}
                  rows="2"
                  required
                />
                <textarea
                  name="content"
                  placeholder="Content"
                  value={articleForm.content}
                  onChange={handleArticleChange}
                  rows="4"
                  required
                />
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleArticleChange}
                />
                <input
                  type="file"
                  name="pdf"
                  accept=".pdf"
                  onChange={handleArticleChange}
                />
                <button type="submit">
                  {editingArticle ? 'Update Article' : 'Add Article'}
                </button>
              </form>

              <div className="articles-list">
                <h3>Articles List</h3>
                {articles.length === 0 ? (
                  <p>No articles yet. Create one above!</p>
                ) : (
                  articles.map(article => (
                    <div key={article._id} className="article-item">
                      <div className="article-info">
                        <h4>{article.title}</h4>
                        <p>{article.summary}</p>
                      </div>
                      <div className="article-actions">
                        <button 
                          onClick={() => handleToggleFeatured(article)}
                          className={`btn-featured ${article.isFeatured ? 'active' : ''}`}
                        >
                          {article.isFeatured ? '🏠 Remove' : '🏠 Add'}
                        </button>
                        <button 
                          onClick={() => handleEditArticle(article)}
                          className="btn-warning"
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteArticle(article._id)}
                          className="btn-danger"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        {/* New Pages/Header Items Panel */}
        <div className="admin-panel pages-panel">
          <h2>🔗 Header Items / Pages</h2>
          <form onSubmit={handlePageSubmit} className="page-form">
            <input
              type="text"
              name="title"
              placeholder="Title (shown in header)"
              value={pageForm.title}
              onChange={handlePageChange}
              required
            />
            <input
              type="text"
              name="heading"
              placeholder="Heading (shown on page)"
              value={pageForm.heading}
              onChange={handlePageChange}
              required
            />
            <textarea
              name="content"
              placeholder="Content (shown on page)"
              value={pageForm.content}
              onChange={handlePageChange}
              rows="4"
              required
            />
            <button type="submit">
              {editingPage ? 'Update Page' : 'Add Page'}
            </button>
          </form>

          <div className="pages-list">
            <h3>Pages List</h3>
            {pages.length === 0 ? (
              <p>No pages yet. Create one above!</p>
            ) : (
              pages.map(page => (
                <div key={page._id} className="page-item">
                  <div className="page-info">
                    <h4>{page.title}</h4>
                    <p>{page.heading}</p>
                  </div>
                  <div className="page-actions">
                    <button 
                      onClick={() => handleEditPage(page)}
                      className="btn-warning"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDeletePage(page._id)}
                      className="btn-danger"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;