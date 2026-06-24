import React from 'react';
import { Plus, Check } from 'lucide-react';
import './MovieCard.css';

const MovieCard = ({ movie, isWatchlist, onToggleWatchlist, onClick }) => {
  const { Title, Year, imdbID, Type, Poster } = movie;

  const handleWatchlistClick = (e) => {
    e.stopPropagation(); // Avoid opening the detailed modal when toggling favorites
    onToggleWatchlist(movie);
  };

  // Fallback poster if OMDb returns "N/A"
  const fallbackPoster = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=300&h=450&fit=crop';
  const posterUrl = Poster === 'N/A' || !Poster ? fallbackPoster : Poster;

  const handleImageError = (e) => {
    e.target.src = fallbackPoster;
  };

  return (
    <div className="movie-card glow-effect" onClick={() => onClick(imdbID)}>
      {/* Poster Image */}
      <div className="poster-wrapper">
        <img 
          src={posterUrl} 
          alt={Title} 
          className="poster-img"
          loading="lazy"
          onError={handleImageError}
        />
        
        {/* Watchlist Floating Button */}
        <button 
          className={`watchlist-toggle-btn ${isWatchlist ? 'active' : ''}`}
          onClick={handleWatchlistClick}
          title={isWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        >
          {isWatchlist ? <Check size={16} /> : <Plus size={16} />}
        </button>

        {/* Type Badge */}
        <span className="type-badge">
          {Type}
        </span>
      </div>

      {/* Movie Details Info */}
      <div className="movie-info">
        <span className="movie-year">{Year}</span>
        <h4 className="movie-title" title={Title}>{Title}</h4>
      </div>
    </div>
  );
};

export default MovieCard;
