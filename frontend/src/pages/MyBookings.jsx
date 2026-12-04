import { useState, useEffect } from 'react';
import axios from 'axios';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/bookings/my-bookings');
            setBookings(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>My Bookings</h1>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {bookings.map(booking => (
                    <div key={booking._id} className="glass card">
                        <h3>{booking.event.title}</h3>
                        <p style={{ color: 'var(--text-dim)' }}>
                            Scheduled for: {new Date(booking.event.date).toLocaleDateString()} at {booking.event.location}
                        </p>
                        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            Booked on: {new Date(booking.bookingDate).toLocaleDateString()}
                        </p>
                    </div>
                ))}
                {bookings.length === 0 && <p style={{ color: 'var(--text-dim)' }}>You haven't booked any events yet.</p>}
            </div>
        </div>
    );
};

export default MyBookings;
