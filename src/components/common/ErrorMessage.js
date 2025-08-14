import React from 'react';

/**
 * Error message component for displaying errors
 */
const ErrorMessage = ({ message = 'An error occurred' }) => {
  return (
    <div className="error-container">
      <p className="error">{message}</p>
    </div>
  );
};

export default ErrorMessage;
