import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Check, Star, Clock, Calendar, Film, Award, DollarSign, Globe } from 'lucide-react';
import { getMovieDetails } from '../utils/apiService';
import './MovieDetails.css';

const MovieDetails = ({ apiKey, offlineMode, watchlist, onToggleWatchlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fallbackPoster = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=400&h=600&fit=crop';
  const [posterSrc, setPosterSrc] = useState(fallbackPoster);

  useEffect(() => {
    if (movie && movie.Poster) {
      setPosterSrc(movie.Poster === 'N/A' || !movie.Poster ? fallbackPoster : movie.Poster);
    }
  }, [movie]);

  const handleImageError = () => {
    setPosterSrc(fallbackPoster);
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getMovieDetails(id, { apiKey, offlineMode })
      .then((data) => {
        if (!active) return;
        if (data.Response === 'False') {
          setError(data.Error || 'Failed to fetch details');
        } else {
          setMovie(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setError('An unexpected error occurred.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, apiKey, offlineMode]);

  if (loading) {
    return (
      <div className="container movie-detail-loading">
        <button className="btn btn-secondary back-btn shimmer" style={{ width: '100px', height: '40px' }} />
        <div className="detail-layout">
          <div className="detail-poster-skeleton shimmer" />
          <div className="detail-content-skeleton">
            <div className="shimmer skeleton-title" />
            <div className="shimmer skeleton-meta" />
            <div className="shimmer skeleton-ratings" />
            <div className="shimmer skeleton-plot" />
            <div className="shimmer skeleton-line-large" />
            <div className="shimmer skeleton-line-large" style={{ width: '80%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container movie-detail-error fade-in">
        <div className="error-card glass-effect">
          <h3>Oops! Details Unavailable</h3>
          <p>{error || 'The requested movie was not found.'}</p>
          <button className="btn btn-primary" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const {
    Title,
    Rated,
    Released,
    Runtime,
    Genre,
    Director,
    Writer,
    Actors,
    Plot,
    Language,
    Awards,
    Ratings,
    Metascore,
    imdbRating,
    imdbVotes,
    BoxOffice
  } = movie;

  const isWatchlisted = watchlist.some((item) => item.imdbID === movie.imdbID);

  // Find score values
  const rtRating = Ratings?.find(r => r.Source === 'Rotten Tomatoes')?.Value;

  return (
    <div className="movie-detail-page fade-in">
      {/* Blurred Cinematic Backdrop Banner */}
      <div className="cinematic-backdrop" style={{ backgroundImage: `url(${posterSrc})` }}>
        <div className="backdrop-overlay" />
      </div>

      <div className="container detail-container">
        {/* Navigation Action */}
        <button className="btn btn-secondary back-btn glow-effect" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Back to Browse</span>
        </button>

        {/* Cinematic Main Grid */}
        <div className="detail-layout glass-effect">
          {/* Movie Poster Left Side */}
          <div className="detail-poster-wrapper">
            <img src={posterSrc} alt={Title} className="detail-poster-img shadow-card" onError={handleImageError} />
            <button
              className={`btn watchlist-large-btn ${isWatchlisted ? 'watchlisted' : 'btn-primary'}`}
              onClick={() => onToggleWatchlist(movie)}
            >
              {isWatchlisted ? (
                <>
                  <Check size={18} />
                  <span>In Your Watchlist</span>
                </>
              ) : (
                <>
                  <Plus size={18} />
                  <span>Add to Watchlist</span>
                </>
              )}
            </button>
          </div>

          {/* Movie Metadata Right Side */}
          <div className="detail-info-content">
            <div className="title-header-wrapper">
              <h1 className="detail-title">{Title}</h1>
              <div className="details-metadata-row">
                <span className="badge badge-primary">{Rated !== 'N/A' ? Rated : 'Not Rated'}</span>
                <span className="meta-item"><Calendar size={14} />{Released}</span>
                <span className="meta-item"><Clock size={14} />{Runtime}</span>
              </div>
            </div>

            {/* Ratings Indicators Grid */}
            <div className="ratings-block-grid">
              {/* IMDb Rating */}
              {imdbRating !== 'N/A' && (
                <div className="rating-pill-card">
                  <div className="rating-icon-wrapper score-yellow">
                    <Star size={18} fill="#eab308" color="#eab308" />
                  </div>
                  <div className="rating-score-info">
                    <span className="score-value">{imdbRating}<span className="score-denominator">/10</span></span>
                    <span className="score-label">IMDb Rating ({imdbVotes})</span>
                  </div>
                </div>
              )}

              {/* Rotten Tomatoes */}
              {rtRating && (
                <div className="rating-pill-card">
                  <div className="rating-icon-wrapper score-red">
                    <Film size={18} color="#f43f5e" />
                  </div>
                  <div className="rating-score-info">
                    <span className="score-value">{rtRating}</span>
                    <span className="score-label">Rotten Tomatoes</span>
                  </div>
                </div>
              )}

              {/* Metacritic */}
              {Metascore !== 'N/A' && Metascore && (
                <div className="rating-pill-card">
                  <div className="rating-icon-wrapper score-blue">
                    <Award size={18} color="#3b82f6" />
                  </div>
                  <div className="rating-score-info">
                    <span className="score-value">{Metascore}<span className="score-denominator">/100</span></span>
                    <span className="score-label">Metascore</span>
                  </div>
                </div>
              )}
            </div>

            {/* Genre Pills */}
            {Genre !== 'N/A' && (
              <div className="genre-badges-list">
                {Genre.split(', ').map((g) => (
                  <span key={g} className="badge badge-secondary">{g}</span>
                ))}
              </div>
            )}

            {/* Synopsis Plot */}
            <div className="detail-section">
              <h3 className="section-title">Plot Synopsis</h3>
              <p className="plot-text">{Plot}</p>
            </div>

            {/* Cast & Crew Detailed Matrix */}
            <div className="crew-info-grid">
              {Actors !== 'N/A' && (
                <div className="crew-item">
                  <span className="crew-label">Starring</span>
                  <span className="crew-value">{Actors}</span>
                </div>
              )}
              {Director !== 'N/A' && (
                <div className="crew-item">
                  <span className="crew-label">Directed By</span>
                  <span className="crew-value">{Director}</span>
                </div>
              )}
              {Writer !== 'N/A' && (
                <div className="crew-item">
                  <span className="crew-label">Written By</span>
                  <span className="crew-value">{Writer}</span>
                </div>
              )}
              
              {/* Additional Context Metadata */}
              <div className="additional-meta-grid">
                {Language !== 'N/A' && (
                  <div className="meta-box">
                    <Globe size={14} className="meta-box-icon" />
                    <div>
                      <span className="meta-box-label">Language</span>
                      <span className="meta-box-value">{Language}</span>
                    </div>
                  </div>
                )}
                {BoxOffice && BoxOffice !== 'N/A' && (
                  <div className="meta-box">
                    <DollarSign size={14} className="meta-box-icon" />
                    <div>
                      <span className="meta-box-label">Box Office</span>
                      <span className="meta-box-value">{BoxOffice}</span>
                    </div>
                  </div>
                )}
                {Awards !== 'N/A' && (
                  <div className="meta-box span-all">
                    <Award size={14} className="meta-box-icon text-yellow" />
                    <div>
                      <span className="meta-box-label">Awards & Achievements</span>
                      <span className="meta-box-value">{Awards}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
