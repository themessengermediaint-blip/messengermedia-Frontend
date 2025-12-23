import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Home from './Home';
import Article from './Article';
import './index.css';
import AdminDashboard from './components/admin/AdminDashboard';
import CategoryPage from './components/CategoryPage';
import ArticlePage from './Article';
import ArticleDetails from './components/ArticleDetails';
import Footer from './components/Footer';
import DynamicPage from './components/DynamicPage';

const AppContent = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Hide Navbar, Sidebar, and Footer on admin dashboard
  const isAdminPage = location.pathname === '/admin-dashboard';

  const showNavbarAndSidebar = !isAdminPage;

  return (
    <>
      {/* Navbar and Sidebar: Hide on admin */}
      {showNavbarAndSidebar && <Navbar />}
      
      <div className="container">
        {showNavbarAndSidebar && <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />}
        
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/article/:id" element={<Article />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/articledetails/:slug" element={<ArticleDetails />} />
            <Route path="/:slug" element={<DynamicPage />} />
          </Routes>
        </div>
      </div>

      {/* Footer: Hide on admin dashboard */}
      {!isAdminPage && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;