import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Film, Search, Bookmark, Settings, Wifi, WifiOff } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ apiKey, offlineMode, onOpenSettings, watchlistCount }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <nav className="navbar glass-effect">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="logo-icon-wrapper">
            <Film className="logo-icon" />
          </div>
          <span className="logo-text">Cine<span className="highlight">Search</span></span>
        </Link>

        {/* Search Bar */}
        <form className="navbar-search" onSubmit={handleSearchSubmit}>
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search movies, series, titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input form-input"
            />
          </div>
        </form>

        {/* Navigation Actions */}
        <div className="navbar-actions">
          {/* Watchlist Link */}
          <Link to="/watchlist" className="nav-link" title="My Watchlist">
            <Bookmark className="nav-icon" />
            <span className="nav-text">Watchlist</span>
            {watchlistCount > 0 && (
              <span className="watchlist-badge">{watchlistCount}</span>
            )}
          </Link>

          {/* Connection Status Pill */}
          <div 
            className={`status-pill ${offlineMode || !apiKey ? 'sandbox' : 'live'}`}
            title={offlineMode || !apiKey ? "Running in Offline Mock mode" : "Connected to OMDb API Live"}
          >
            {offlineMode || !apiKey ? (
              <>
                <WifiOff size={14} />
                <span>Sandbox</span>
              </>
            ) : (
              <>
                <Wifi size={14} className="pulse-icon" />
                <span>Live Mode</span>
              </>
            )}
          </div>

          {/* Settings Button */}
          <button 
            onClick={onOpenSettings} 
            className="btn-icon-only settings-btn" 
            title="Configure API Keys"
          >
            <Settings className="nav-icon" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
