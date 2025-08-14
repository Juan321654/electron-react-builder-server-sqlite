import React from 'react';

/**
 * Loading component to display while data is being fetched
 */
const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <p>{message}</p>
    </div>
  );
};

export default Loading;
