import React, { useState } from 'react';
import { X, Key, Info, HelpCircle, AlertCircle, Save } from 'lucide-react';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose, apiKey, offlineMode, onSaveSettings }) => {
  const [keyInput, setKeyInput] = useState(apiKey || '');
  const [offlineInput, setOfflineInput] = useState(offlineMode);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!offlineInput && !keyInput.trim()) {
      setErrorMsg('Please enter a valid OMDb API Key to enable Live Mode, or select Offline Sandbox Mode.');
      return;
    }
    setErrorMsg('');
    onSaveSettings({ apiKey: keyInput.trim(), offlineMode: offlineInput });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-effect fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title">
            <Key className="title-icon" />
            <h3>Developer Settings</h3>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="modal-body">
          {/* Offline Switch */}
          <div className="form-group-switch">
            <div className="switch-info">
              <label className="switch-label">Offline Sandbox Mode</label>
              <p className="switch-desc">
                Uses a rich offline database of movies for testing queries. No API keys needed.
              </p>
            </div>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={offlineInput}
                onChange={(e) => setOfflineInput(e.target.checked)}
              />
              <span className="slider round"></span>
            </label>
          </div>

          {/* API Key Input */}
          <div className={`form-group ${offlineInput ? 'disabled' : ''}`}>
            <label className="form-label">OMDb API Key</label>
            <input
              type="text"
              placeholder="e.g. 5f2d6ea1"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="form-input key-input"
              disabled={offlineInput}
            />
            {!offlineInput && (
              <div className="info-box">
                <Info size={14} className="info-icon" />
                <p>
                  Don't have an API key? You can get a free one (1,000 daily requests) at{' '}
                  <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noreferrer" className="modal-link">
                    omdbapi.com/apikey.aspx
                  </a>.
                </p>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="error-alert">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Quick Help */}
          <div className="help-section">
            <div className="help-title">
              <HelpCircle size={14} />
              <span>Tested Keywords (Sandbox Mode)</span>
            </div>
            <p className="help-text">
              Try searching for: <code>avengers</code>, <code>batman</code>, <code>star wars</code>, <code>interstellar</code>, or <code>matrix</code>.
            </p>
          </div>

          {/* Modal Actions */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsModal;
