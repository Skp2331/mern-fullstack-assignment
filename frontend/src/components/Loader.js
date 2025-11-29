import React from 'react';
import './Loader.css';

const Loader = ({ fullPage = false, message = 'Loading...' }) => {
  if (fullPage) {
    return (
      <div className="loader-overlay">
        <div className="loader-container">
          <div className="loader-spinner"></div>
          {message && <p className="loader-message">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="loader-inline">
      <div className="loader-spinner"></div>
      {message && <span className="loader-message-inline">{message}</span>}
    </div>
  );
};

export default Loader;

