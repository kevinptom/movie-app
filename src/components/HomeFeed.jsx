import React, { useState, useEffect } from 'react';
import { Star, Play, Plus, Check, Calendar, SlidersHorizontal, Sparkles } from 'lucide-react';
import { searchMovies } from '../utils/apiService';
import MovieGrid from './MovieGrid';
import './HomeFeed.css';

// Pre-configured premium featured movie details
const FEATURED_MOVIE = {
  imdbID: "tt0816692",
  Title: "Interstellar",
  Year: "2014",
  Plot: "When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
  imdbRating: "8.7",
  Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFkODktY2FiYWJiNDQwWdg4XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  Backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop"
};

const HomeFeed = ({ apiKey, offlineMode, watchlist, onToggleWatchlist, onMovieClick }) => {
  // Search parameters states
  const [activeCategory, setActiveCategory] = useState('avengers');
  const [filterType, setFilterType] = useState(''); // '', 'movie', 'series'
  const [filterYear, setFilterYear] = useState('');
  
  // Results states
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Show/Hide filters pane
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'avengers', label: 'Avengers' },
    { id: 'batman', label: 'Batman' },
    { id: 'star wars', label: 'Star Wars' },
    { id: 'matrix', label: 'The Matrix' }
  ];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg('');

    searchMovies({
      query: activeCategory,
      type: filterType,
      year: filterYear,
      apiKey,
      offlineMode
    })
      .then((data) => {
        if (!active) return;
        if (data.Response === 'True') {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setErrorMsg(data.Error || 'No movies found.');
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setErrorMsg('Something went wrong.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeCategory, filterType, filterYear, apiKey, offlineMode]);

  const isFeaturedWatchlisted = watchlist.some(item => item.imdbID === FEATURED_MOVIE.imdbID);

  return (
    <div className="home-feed-page">
      {/* Featured Cinematic Hero Banner */}
      <div className="hero-banner" style={{ backgroundImage: `url(${FEATURED_MOVIE.Backdrop})` }}>
        <div className="hero-overlay" />
        <div className="container hero-content-wrapper">
          <div className="hero-badge-row">
            <span className="badge badge-primary">Featured Film</span>
            <div className="hero-rating">
              <Star size={16} fill="#eab308" color="#eab308" />
              <span>{FEATURED_MOVIE.imdbRating} Rating</span>
            </div>
          </div>
          <h1 className="hero-title">{FEATURED_MOVIE.Title}</h1>
          <p className="hero-plot">{FEATURED_MOVIE.Plot}</p>
          <div className="hero-action-buttons">
            <button className="btn btn-primary" onClick={() => onMovieClick(FEATURED_MOVIE.imdbID)}>
              <Play size={16} fill="white" />
              <span>View Details</span>
            </button>
            <button 
              className={`btn ${isFeaturedWatchlisted ? 'watchlisted' : 'btn-secondary'}`}
              onClick={() => onToggleWatchlist(FEATURED_MOVIE)}
            >
              {isFeaturedWatchlisted ? <Check size={16} /> : <Plus size={16} />}
              <span>{isFeaturedWatchlisted ? 'In Watchlist' : 'Add Watchlist'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main browse section */}
      <div className="container browse-section">
        <div className="browse-header-row">
          <div className="browse-title-wrapper">
            <Sparkles className="browse-title-icon" />
            <h2>Explore Categories</h2>
          </div>

          {/* Filter toggle button */}
          <button 
            className={`btn btn-secondary filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
          </button>
        </div>

        {/* Categories Tabs Selector */}
        <div className="category-tabs-wrapper">
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setErrorMsg('');
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible Filters Pane */}
        {showFilters && (
          <div className="filters-pane glass-effect fade-in">
            <div className="filter-group">
              <label className="filter-label">Content Type</label>
              <div className="filter-select-wrapper">
                <select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                  className="form-input filter-select"
                >
                  <option value="">All Types</option>
                  <option value="movie">Movies Only</option>
                  <option value="series">Series Only</option>
                  <option value="episode">Episodes Only</option>
                </select>
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Release Year</label>
              <div className="filter-input-wrapper">
                <Calendar className="filter-input-icon" size={16} />
                <input
                  type="number"
                  placeholder="e.g. 2019"
                  value={filterYear}
                  onChange={(e) => setFilterYear(e.target.value)}
                  className="form-input filter-year-input"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                />
              </div>
            </div>
            
            {(filterType || filterYear) && (
              <button 
                className="btn btn-secondary reset-filters-btn"
                onClick={() => {
                  setFilterType('');
                  setFilterYear('');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* Main Grid display */}
        {errorMsg ? (
          <div className="error-display glass-effect fade-in">
            <p>{errorMsg}</p>
            <button className="btn btn-secondary" onClick={() => {
              setFilterType('');
              setFilterYear('');
              setActiveCategory('avengers');
            }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <MovieGrid
            movies={movies}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={onToggleWatchlist}
            onMovieClick={onMovieClick}
          />
        )}
      </div>
    </div>
  );
};

export default HomeFeed;
