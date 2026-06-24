import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, SlidersHorizontal, Calendar } from 'lucide-react';
import { searchMovies } from '../utils/apiService';
import MovieGrid from './MovieGrid';
import './SearchFeed.css';

const SearchFeed = ({ apiKey, offlineMode, watchlist, onToggleWatchlist, onMovieClick }) => {
  const { searchTerm } = useParams();
  const navigate = useNavigate();

  // Search parameters states
  const [filterType, setFilterType] = useState(''); // '', 'movie', 'series'
  const [filterYear, setFilterYear] = useState('');
  
  // Results states
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Show/Hide filters pane
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg('');

    searchMovies({
      query: searchTerm,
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
          setErrorMsg(data.Error || 'No movies found matching your search.');
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setErrorMsg('Something went wrong during fetching.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [searchTerm, filterType, filterYear, apiKey, offlineMode]);

  return (
    <div className="search-feed-page container fade-in">
      {/* Back button and Search title */}
      <div className="search-header-nav">
        <button className="btn btn-secondary back-btn glow-effect" onClick={() => navigate('/')}>
          <ArrowLeft size={16} />
          <span>Back to Browse</span>
        </button>
      </div>

      <div className="search-header-row">
        <div className="search-title-wrapper">
          <Sparkles className="search-title-icon" />
          <h2>
            Search Results for: <span className="query-highlight">"{decodeURIComponent(searchTerm)}"</span>
          </h2>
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
  );
};

export default SearchFeed;
