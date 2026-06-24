import React from 'react';
import MovieCard from './MovieCard';
import { HelpCircle, Sparkles } from 'lucide-react';
import './MovieGrid.css';

const MovieGrid = ({ movies, loading, watchlist, onToggleWatchlist, onMovieClick }) => {
  
  // Render shimmer placeholders when fetching data
  if (loading) {
    return (
      <div className="movie-grid">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div className="skeleton-card glass-effect" key={idx}>
            <div className="skeleton-poster shimmer" />
            <div className="skeleton-info">
              <div className="skeleton-line shimmer width-30" />
              <div className="skeleton-line shimmer width-80" />
              <div className="skeleton-line shimmer width-60" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Render empty state if no movies are found
  if (!movies || movies.length === 0) {
    return (
      <div className="empty-state glass-effect fade-in">
        <div className="empty-icon-wrapper">
          <HelpCircle size={32} className="empty-icon" />
        </div>
        <h3>No Movies Found</h3>
        <p className="empty-desc">
          We couldn't find any listings matching your search. Please adjust your keywords or make sure you have chosen the right API configuration.
        </p>
        <div className="empty-tips">
          <div className="tips-title">
            <Sparkles size={14} className="tip-icon" />
            <span>Search Tips</span>
          </div>
          <ul>
            <li>Check for typos or spelling mistakes</li>
            <li>Use specific keywords (e.g. "Avengers" instead of "ave")</li>
            <li>If running in Sandbox Mode, try: <code>avengers</code>, <code>batman</code>, or <code>star wars</code></li>
          </ul>
        </div>
      </div>
    );
  }

  // Render movie list
  return (
    <div className="movie-grid fade-in">
      {movies.map((movie) => {
        const isWatchlisted = watchlist.some((item) => item.imdbID === movie.imdbID);
        return (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isWatchlist={isWatchlisted}
            onToggleWatchlist={onToggleWatchlist}
            onClick={onMovieClick}
          />
        );
      })}
    </div>
  );
};

export default MovieGrid;
