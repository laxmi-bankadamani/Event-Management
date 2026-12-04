import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', location: '', category: ''
    });
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/events');
            setEvents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/events/${id}`);
            fetchEvents();
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/events', formData);
            setFormData({ title: '', description: '', date: '', location: '', category: '' });
            setShowForm(false);
            fetchEvents();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Admin Dashboard</h1>
                <button className="btn" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : 'Add New Event'}
                </button>
            </div>

            {showForm && (
                <div className="glass card" style={{ marginBottom: '2rem' }}>
                    <h3>Create Event</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input className="input-field" placeholder="Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                        <input className="input-field" placeholder="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required />
                        <input className="input-field" type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required />
                        <input className="input-field" placeholder="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
                        <textarea className="input-field" placeholder="Description" style={{ gridColumn: '1 / -1', minHeight: '100px' }} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                        <button className="btn" style={{ gridColumn: '1 / -1' }}>Create Event</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
                {events.map(event => (
                    <div key={event._id} className="glass card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>{event.title}</h3>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                                {new Date(event.date).toLocaleDateString()} • {event.location} • {event.category}
                            </p>
                        </div>
                        <button className="btn btn-danger" onClick={() => handleDelete(event._id)}>Delete</button>
                    </div>
                ))}
                {events.length === 0 && <p style={{ color: 'var(--text-dim)', textAlign: 'center' }}>No events found.</p>}
            </div>
        </div>
    );
};

export default AdminDashboard;
