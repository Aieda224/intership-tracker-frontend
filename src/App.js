import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://internship-tracker-backend-bkwt.onrender.com';

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({ company: '', role: '', appliedDate: '', status: 'Applied' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const fetchApps = async () => {
    const res = await axios.get(`${API_URL}/applications`);
    setApplications(res.data);
  };

  useEffect(() => { fetchApps(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/applications`, form);
    setForm({ company: '', role: '', appliedDate: '', status: 'Applied' });
    fetchApps();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`${API_URL}/applications/${id}`, { status });
    fetchApps();
  };

  const deleteApp = async (id) => {
    await axios.delete(`${API_URL}/applications/${id}`);
    fetchApps();
  };

  const inputStyle = { padding: '8px', border: '1px solid #ccc', borderRadius: '5px', flex: '1' };
  const buttonStyle = { padding: '8px 16px', background: '#2c3e50', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' };
  const deleteButtonStyle = { padding: '5px 10px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' };
  const cardStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid #eee', borderRadius: '8px', marginBottom: '10px' };
  const statusBadge = (status) => {
    const colors = { Applied: '#3498db', Interview: '#f39c12', Rejected: '#e74c3c', Offer: '#2ecc71' };
    return { background: colors[status] || '#999', color: '#fff', padding: '4px 10px', borderRadius: '12px', fontSize: '12px' };
  };

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interview: applications.filter(a => a.status === 'Interview').length,
    offer: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  const filteredApps = applications
    .filter(app => filterStatus === 'All' || app.status === filterStatus)
    .filter(app => app.company.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
      <h1 style={{ color: '#2c3e50' }}>Internship Tracker</h1>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap', fontSize: '14px' }}>
        <span>Total: <strong>{stats.total}</strong></span>
        <span>Applied: <strong>{stats.applied}</strong></span>
        <span>Interview: <strong>{stats.interview}</strong></span>
        <span>Offer: <strong>{stats.offer}</strong></span>
        <span>Rejected: <strong>{stats.rejected}</strong></span>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input placeholder="Company" value={form.company} onChange={e => setForm({...form, company: e.target.value})} style={inputStyle} required />
        <input placeholder="Role" value={form.role} onChange={e => setForm({...form, role: e.target.value})} style={inputStyle} required />
        <input type="date" value={form.appliedDate} onChange={e => setForm({...form, appliedDate: e.target.value})} style={inputStyle} required />
        <button type="submit" style={buttonStyle}>Add</button>
      </form>

      <input
        placeholder="Search by company..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ ...inputStyle, marginBottom: '15px', width: '100%', maxWidth: '300px', display: 'block' }}
      />

      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px', fontSize: '14px' }}>Filter:</label>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '6px' }}>
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>
      </div>

      <div>
        {filteredApps.length === 0 && <p style={{ color: '#888' }}>No applications found.</p>}
        {filteredApps.map(app => (
          <div key={app._id} style={cardStyle}>
            <div>
              <strong>{app.company}</strong> — {app.role}
              <div style={{ fontSize: '13px', color: '#777' }}>{app.appliedDate}</div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={statusBadge(app.status)}>{app.status}</span>
              <select value={app.status} onChange={e => updateStatus(app._id, e.target.value)} style={{ padding: '5px' }}>
                <option>Applied</option>
                <option>Interview</option>
                <option>Rejected</option>
                <option>Offer</option>
              </select>
              <button onClick={() => deleteApp(app._id)} style={deleteButtonStyle}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;