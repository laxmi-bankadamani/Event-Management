import { useState, useEffect } from 'react';
import axios from 'axios';

const UserDashboard = () => {
    const [events, setEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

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

    const handleBook = async (eventId) => {
        if (!window.confirm('Confirm booking?')) return;
        try {
            await axios.post('http://localhost:5000/api/bookings', { eventId });
            alert('Booking successful!');
        } catch (err) {
            console.error(err);
            alert('Booking failed.');
        }
    };

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '3rem', padding: '2rem', background: 'linear-gradient(to right, var(--primary), var(--secondary))', borderRadius: '1rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Discover Events</h1>
                <input
                    className="input-field"
                    style={{ maxWidth: '500px', margin: '0 auto', display: 'block' }}
                    placeholder="Search events by title or category..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {filteredEvents.map(event => (
                    <div key={event._id} className="glass card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '150px', background: 'var(--bg-card)', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
                            {event.category}
                        </div>
                        <h3>{event.title}</h3>
                        <p style={{ color: 'var(--text-dim)' }}>{new Date(event.date).toLocaleDateString()} @ {event.location}</p>
                        <p style={{ flex: 1 }}>{event.description}</p>
                        <button className="btn" style={{ marginTop: '1rem' }} onClick={() => handleBook(event._id)}>Book Now</button>
                    </div>
                ))}
            </div>
            {filteredEvents.length === 0 && <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-dim)' }}>No events match your search.</p>}
        </div>
    );
};

export default UserDashboard;
