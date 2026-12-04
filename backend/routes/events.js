const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { auth, admin } = require('../middleware/auth');

// Get all events
router.get('/', async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add event (Admin)
router.post('/', auth, admin, async (req, res) => {
    try {
        const newEvent = new Event({ ...req.body, createdBy: req.user.id });
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete event (Admin)
router.delete('/:id', auth, admin, async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
