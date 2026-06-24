import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeFeed from './components/HomeFeed';
import SearchFeed from './components/SearchFeed';
import MovieDetails from './components/MovieDetails';
import Watchlist from './components/Watchlist';
import SettingsModal from './components/SettingsModal';
import './App.css';

// Pre-load default states from localStorage or env fallbacks
const getInitialApiKey = () => {
  return localStorage.getItem('cinesearch_api_key') || import.meta.env.VITE_OMDB_API_KEY || '';
};

const getInitialOfflineMode = (apiKey) => {
  const stored = localStorage.getItem('cinesearch_offline_mode');
  if (stored !== null) {
    return stored === 'true';
  }
  // If no stored value, default to offline Sandbox mode if API key is blank
  return !apiKey;
};

const getInitialWatchlist = () => {
  try {
    const stored = localStorage.getItem('cinesearch_watchlist');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading watchlist from localStorage:', error);
    return [];
  }
};

function App() {
  const navigate = useNavigate();

  // App settings state
  const [apiKey, setApiKey] = useState(getInitialApiKey);
  const [offlineMode, setOfflineMode] = useState(() => getInitialOfflineMode(getInitialApiKey()));
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // User watchlist state
  const [watchlist, setWatchlist] = useState(getInitialWatchlist);

  // Sync watchlist changes to localStorage
  useEffect(() => {
    localStorage.setItem('cinesearch_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // Handle add/remove movie from watchlist
  const handleToggleWatchlist = (movie) => {
    setWatchlist((prevWatchlist) => {
      const isAlreadyIn = prevWatchlist.some((item) => item.imdbID === movie.imdbID);
      if (isAlreadyIn) {
        // Remove
        return prevWatchlist.filter((item) => item.imdbID !== movie.imdbID);
      } else {
        // Add
        return [...prevWatchlist, {
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Type: movie.Type || 'movie',
          Poster: movie.Poster
        }];
      }
    });
  };

  // Handle settings update
  const handleSaveSettings = ({ apiKey: newKey, offlineMode: newOffline }) => {
    setApiKey(newKey);
    setOfflineMode(newOffline);
    localStorage.setItem('cinesearch_api_key', newKey);
    localStorage.setItem('cinesearch_offline_mode', String(newOffline));
  };

  // Global navigation shortcut for movie clicks
  const handleMovieClick = (imdbID) => {
    navigate(`/movie/${imdbID}`);
  };

  return (
    <div className="app-layout">
      {/* Universal Navigation Header */}
      <Navbar
        apiKey={apiKey}
        offlineMode={offlineMode}
        onOpenSettings={() => setIsSettingsOpen(true)}
        watchlistCount={watchlist.length}
      />

      {/* Main Pages Content Container */}
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomeFeed
                apiKey={apiKey}
                offlineMode={offlineMode}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onMovieClick={handleMovieClick}
              />
            }
          />
          <Route
            path="/search/:searchTerm"
            element={
              <SearchFeed
                apiKey={apiKey}
                offlineMode={offlineMode}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onMovieClick={handleMovieClick}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={
              <MovieDetails
                apiKey={apiKey}
                offlineMode={offlineMode}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            }
          />
          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onMovieClick={handleMovieClick}
              />
            }
          />
        </Routes>
      </main>

      {/* Developer API Key and Mode Settings Overlay Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        offlineMode={offlineMode}
        onSaveSettings={handleSaveSettings}
      />
    </div>
  );
}

export default App;
