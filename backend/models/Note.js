// models/Note.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NoteSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Links this note to a specific user in the 'User' collection
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    // Optional fields for future organization/notebooks
    notebook: {
        type: String, // Keep it simple for now, maybe a string name
        default: 'General',
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Note', NoteSchema);
