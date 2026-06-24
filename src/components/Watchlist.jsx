import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Film } from 'lucide-react';
import MovieGrid from './MovieGrid';
import './Watchlist.css';

const Watchlist = ({ watchlist, onToggleWatchlist, onMovieClick }) => {
  const navigate = useNavigate();

  return (
    <div className="watchlist-page container fade-in">
      {/* Page Header */}
      <div className="watchlist-header">
        <div className="title-wrapper">
          <Bookmark className="header-icon" />
          <h2>My Watchlist</h2>
        </div>
        <span className="count-pill">
          {watchlist.length} {watchlist.length === 1 ? 'Movie' : 'Movies'} Saved
        </span>
      </div>

      {/* Grid rendering (uses custom empty state if watchlist size is 0) */}
      {watchlist.length > 0 ? (
        <MovieGrid
          movies={watchlist}
          loading={false}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
          onMovieClick={onMovieClick}
        />
      ) : (
        <div className="watchlist-empty glass-effect">
          <div className="empty-bookmark-wrapper">
            <Bookmark className="empty-bookmark-icon" />
          </div>
          <h3>Your Watchlist is Empty</h3>
          <p>
            You haven't added any movies to your watchlist yet. Browse titles on the home screen and click the "+" icon to add them.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            <Film size={16} />
            Explore Movies
          </button>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
