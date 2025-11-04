// routes/notes.js
const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Note = require('../models/Note');

// @route GET api/notes
// @desc Get user notes with pagination, filter, and search
// @access Private
router.get('/', auth, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const searchQuery = req.query.search || ''; // Get search term from query
        const filterNotebook = req.query.notebook || ''; // Get notebook filter

        // Start building our Mongoose query conditions
        let conditions = { user: req.user.id };

        // 1. Add search condition (case-insensitive search on title or content)
        if (searchQuery) {
            conditions.$or = [
                { title: { $regex: searchQuery, $options: 'i' } },
                { content: { $regex: searchQuery, $options: 'i' } }
            ];
        }

        // 2. Add notebook filter condition
        if (filterNotebook && filterNotebook !== 'All Notes') {
            conditions.notebook = filterNotebook;
        }

        // Count total documents that match the conditions
        const totalNotes = await Note.countDocuments(conditions);

        // Fetch notes that match conditions, with pagination limits
        const notes = await Note.find(conditions)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.json({
            notes,
            currentPage: page,
            totalPages: Math.ceil(totalNotes / limit),
            totalNotes
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route POST api/notes
// @desc Create a new note
// @access Private
router.post(
    '/',
    [
        auth, // Use the authentication middleware
        [
            check('title', 'Title is required').not().isEmpty(),
            check('content', 'Content is required').not().isEmpty(),
        ],
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, content, notebook } = req.body;

        try {
            const newNote = new Note({
                title,
                content,
                notebook,
                user: req.user.id, // Assign the note to the authenticated user ID
            });

            const note = await newNote.save();
            res.json(note); // Respond with the created note object
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    }
);

// @route PUT api/notes/:id
// @desc Update a specific note
// @access Private
router.put('/:id', auth, async (req, res) => {
    const { title, content, notebook } = req.body;

    // Build note object based on fields provided in the request
    const noteFields = {};
    if (title) noteFields.title = title;
    if (content) noteFields.content = content;
    if (notebook) noteFields.notebook = notebook;
    noteFields.updatedAt = new Date(); // Manually update the timestamp

    try {
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ msg: 'Note not found' });

        // Ensure user owns the note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        // Update the note
        note = await Note.findByIdAndUpdate(
            req.params.id,
            { $set: noteFields },
            { new: true } // Return the updated document
        );

        res.json(note);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route DELETE api/notes/:id
// @desc Delete a note
// @access Private
router.delete('/:id', auth, async (req, res) => {
    try {
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ msg: 'Note not found' });

        // Ensure user owns the note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await Note.deleteOne({ _id: req.params.id });

        res.json({ msg: 'Note removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;
