import React, { useEffect, useState } from 'react';
import api from '../api';
import AnimatedCard from '../components/AnimatedCard';
import Loader from '../components/Loader';

const initialForm = { name: '', description: '' };

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTeams = async () => {
    setLoading(true);
    try {
      const res = await api.get('/teams');
      setTeams(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/teams/${editingId}`, form);
      } else {
        await api.post('/teams', form);
      }
      setForm(initialForm);
      setEditingId(null);
      loadTeams();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (team) => {
    setEditingId(team.id);
    setForm({ name: team.name, description: team.description || '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this team?')) return;
    try {
      await api.delete(`/teams/${id}`);
      loadTeams();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="cards-grid">
      <AnimatedCard
        title={editingId ? 'Edit team' : 'Create team'}
        subtitle="Create functional or project teams"
      >
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.7rem' }}>
          <div>
            <label>Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Description</label>
            <textarea
              style={{
                background: '#020617',
                border: '1px solid #1f2937',
                color: 'inherit',
                borderRadius: '8px',
                padding: '0.4rem',
                resize: 'vertical',
                minHeight: '60px'
              }}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>
          <div style={{ textAlign: 'right' }}>
            <button className="btn">
              {editingId ? 'Update team' : 'Create team'}
            </button>
          </div>
        </form>
      </AnimatedCard>

      <AnimatedCard title="Teams list" subtitle="Manage teams">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {teams.map((team, idx) => (
              <tr key={team.id}>
                <td>{idx + 1}</td>
                <td>{team.name}</td>
                <td style={{ fontSize: '0.8rem' }}>{team.description}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ marginRight: '0.3rem', fontSize: '0.75rem' }}
                    onClick={() => handleEdit(team)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn"
                    style={{ fontSize: '0.75rem', background: '#b91c1c' }}
                    onClick={() => handleDelete(team.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {teams.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', color: '#9ca3af' }}>
                  No teams yet. Create one using the form.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </AnimatedCard>
    </div>
  );
};

export default TeamsPage;
