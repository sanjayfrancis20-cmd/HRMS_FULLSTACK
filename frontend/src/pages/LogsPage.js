import React, { useEffect, useState } from 'react';
import api from '../api';
import AnimatedCard from '../components/AnimatedCard';
import Loader from '../components/Loader';

const LogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/logs');
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  if (loading) return <Loader />;

  return (
    <AnimatedCard
      title="Audit log"
      subtitle="All backend operations that affect data"
      right={
        <button className="btn btn-secondary" onClick={loadLogs}>
          Refresh
        </button>
      }
    >
      <table className="table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Action</th>
            <th>Details</th>
            <th>User</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td style={{ fontSize: '0.75rem' }}>
                {new Date(log.created_at).toLocaleString()}
              </td>
              <td>{log.action}</td>
              <td style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
                {log.details}
              </td>
              <td style={{ fontSize: '0.75rem' }}>{log.user_email || '-'}</td>
            </tr>
          ))}
          {logs.length === 0 && (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', color: '#9ca3af' }}>
                No logs yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </AnimatedCard>
  );
};

export default LogsPage;
