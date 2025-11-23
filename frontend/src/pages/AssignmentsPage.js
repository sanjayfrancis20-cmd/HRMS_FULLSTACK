import React, { useEffect, useState } from 'react';
import api from '../api';
import AnimatedCard from '../components/AnimatedCard';
import Loader from '../components/Loader';

const AssignmentsPage = () => {
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selection, setSelection] = useState({ employee_id: '', team_id: '' });
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [empRes, teamRes, assignRes] = await Promise.all([
        api.get('/employees'),
        api.get('/teams'),
        api.get('/assignments')
      ]);
      setEmployees(empRes.data);
      setTeams(teamRes.data);
      setAssignments(assignRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAssign = async () => {
    if (!selection.employee_id || !selection.team_id) return;
    try {
      await api.post('/assignments', selection);
      setSelection({ employee_id: '', team_id: '' });
      loadAll();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (employee_id, team_id) => {
    try {
      await api.delete('/assignments', { data: { employee_id, team_id } });
      loadAll();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="cards-grid">
      <AnimatedCard
        title="Assign employee to team"
        subtitle="An employee can belong to multiple teams"
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label>Employee</label>
            <select
              value={selection.employee_id}
              onChange={(e) =>
                setSelection((s) => ({ ...s, employee_id: e.target.value }))
              }
            >
              <option value="">Select employee</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.first_name} {e.last_name}
                </option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label>Team</label>
            <select
              value={selection.team_id}
              onChange={(e) =>
                setSelection((s) => ({ ...s, team_id: e.target.value }))
              }
            >
              <option value="">Select team</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn" onClick={handleAssign}>
            Assign
          </button>
        </div>
      </AnimatedCard>

      <AnimatedCard
        title="Employee-team map"
        subtitle="Current assignments"
      >
        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Team</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={`${a.employee_id}-${a.team_id}`}>
                <td>
                  {a.first_name} {a.last_name}
                </td>
                <td>{a.team_name}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ fontSize: '0.75rem' }}
                    onClick={() => handleRemove(a.employee_id, a.team_id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', color: '#9ca3af' }}>
                  No assignments defined yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </AnimatedCard>
    </div>
  );
};

export default AssignmentsPage;
