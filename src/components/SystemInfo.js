import React, { useState, useEffect } from 'react';
import { systemApi } from "../api"
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';

/**
 * System Information component
 * Displays system hardware information
 */
const SystemInfo = () => {
  const [systemInfo, setSystemInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSystemInfo = async () => {
      try {
        setLoading(true);
        const data = await systemApi.getSystemInfo();
        console.log("data: ", data);
      
        setSystemInfo(data);
        setError(null);
      } catch (err) {
        setError('Failed to load system information');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSystemInfo();
  }, []);

  if (loading) return <Loading message="Loading system information..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="system-info-container">
      <h2>System Information</h2>
      
      {systemInfo && (
        <div className="system-info">
          <p>CPU Model: {systemInfo.cpuModel}</p>
          <p>CPU Cores: {systemInfo.cpuCores}</p>
        </div>
      )}
    </div>
  );
};

export default SystemInfo;
