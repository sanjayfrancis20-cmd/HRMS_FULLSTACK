import React, { useEffect, useState } from 'react';
import api from '../api';
import AnimatedCard from '../components/AnimatedCard';
import Loader from '../components/Loader';

const initialForm = {
  first_name: '',
  last_name: '',
  email: '',
  job_title: '',
  status: 'active'
};

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/employees/${editingId}`, form);
      } else {
        await api.post('/employees', form);
      }
      setForm(initialForm);
      setEditingId(null);
      loadEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setForm({
      first_name: emp.first_name,
      last_name: emp.last_name,
      email: emp.email,
      job_title: emp.job_title || '',
      status: emp.status
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      loadEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="cards-grid">
      <AnimatedCard
        title={editingId ? 'Edit employee' : 'Create employee'}
        subtitle="Basic employee details"
      >
        <form
          onSubmit={handleSubmit}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem 1rem' }}
        >
          <div>
            <label>First name</label>
            <input
              value={form.first_name}
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Last name</label>
            <input
              value={form.last_name}
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label>Job title</label>
            <input
              value={form.job_title}
              onChange={(e) => setForm({ ...form, job_title: e.target.value })}
            />
          </div>
          <div>
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div style={{ alignSelf: 'end', justifySelf: 'end' }}>
            <button className="btn" type="submit">
              {editingId ? 'Update employee' : 'Create employee'}
            </button>
          </div>
        </form>
      </AnimatedCard>

      <AnimatedCard
        title="Employees list"
        subtitle="View and manage employees"
      >
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Job title</th>
              <th>Status</th>
              <th>Email</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr key={emp.id}>
                <td>{idx + 1}</td>
                <td>
                  {emp.first_name} {emp.last_name}
                </td>
                <td>{emp.job_title}</td>
                <td>
                  <span className="chip">
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '999px',
                        background:
                          emp.status === 'active' ? '#22c55e' : '#f97316'
                      }}
                    />
                    {emp.status}
                  </span>
                </td>
                <td style={{ fontSize: '0.8rem' }}>{emp.email}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn btn-secondary"
                    style={{ marginRight: '0.3rem', fontSize: '0.75rem' }}
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn"
                    style={{ fontSize: '0.75rem', background: '#b91c1c' }}
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: '#9ca3af' }}>
                  No employees yet. Create one using the form.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </AnimatedCard>
    </div>
  );
};

export default EmployeesPage;
