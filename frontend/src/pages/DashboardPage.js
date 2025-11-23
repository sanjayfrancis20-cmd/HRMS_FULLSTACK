import React, { useEffect, useState } from 'react';
import api from '../api';
import AnimatedCard from '../components/AnimatedCard';
import Loader from '../components/Loader';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [empRes, teamRes, logsRes] = await Promise.all([
          api.get('/employees'),
          api.get('/teams'),
          api.get('/logs')
        ]);
        setStats({
          employees: empRes.data.length,
          teams: teamRes.data.length,
          logsToday: logsRes.data.slice(0, 5)
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="cards-grid">
      <AnimatedCard
        title="Employees"
        subtitle="Total employees in your organisation"
        right={<span className="chip">{stats.employees} total</span>}
      >
        <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
          Create, update and deactivate employees from the Employees page.
        </p>
      </AnimatedCard>

      <AnimatedCard
        title="Teams"
        subtitle="Functional and project teams"
        right={<span className="chip">{stats.teams} teams</span>}
      >
        <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
          Use team assignment to map people to squads and departments.
        </p>
      </AnimatedCard>

      <AnimatedCard
        title="Recent activity"
        subtitle="Last few audited actions"
      >
        {stats.logsToday.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
            No logs recorded yet.
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8rem' }}>
            {stats.logsToday.map((log) => (
              <li key={log.id} style={{ marginBottom: '0.4rem' }}>
                <strong>{log.action}</strong>{' '}
                <span style={{ color: '#9ca3af' }}>
                  – {log.details} ({new Date(log.created_at).toLocaleString()})
                </span>
              </li>
            ))}
          </ul>
        )}
      </AnimatedCard>
    </div>
  );
};

export default DashboardPage;
