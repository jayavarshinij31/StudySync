// src/pages/NotesDashboard.jsx (FINAL COMPLETE FILE)
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css'; 
import { useAuth } from '../context/AuthContext';
import NoteItem from '../components/NoteItem';  

const NotesDashboard = () => {
    // --- State Variables ---
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [notebook, setNotebook] = useState('General'); 
    const [message, setMessage] = useState('');
    const [editingNoteId, setEditingNoteId] = useState(null); 
    const [filterNotebook, setFilterNotebook] = useState(null); 
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const notesPerPage = 5; 

    const { token } = useAuth(); 

    // --- Data Fetching Logic ---

    // The core function to fetch notes from the backend API
    const fetchNotes = async () => {
        try {
            // Pass all filters, search, and pagination parameters to the backend
            const res = await axios.get('http://localhost:5000/api/notes', {
                headers: { 'x-auth-token': token },
                params: { 
                    page: currentPage, 
                    limit: notesPerPage,
                    search: searchTerm,
                    notebook: filterNotebook
                }
            });
            
            setNotes(res.data.notes); 
            setTotalPages(res.data.totalPages);

        } catch (err) {
            console.error(err);
            setMessage('Failed to fetch notes.');
        }
    };

    // Effect hook runs on initial load AND whenever filter/page/search terms change
    useEffect(() => {
        fetchNotes();
    }, [token, currentPage, searchTerm, filterNotebook]); 

    // --- Helper Functions ---
    const resetForm = () => {
        setTitle('');
        setContent('');
        setNotebook('General'); 
        setEditingNoteId(null);
    };

    // --- Notes Handlers (CRUD) ---
    const handleAddNote = async () => {
        try {
            const newNote = { title, content, notebook };
            const res = await axios.post('http://localhost:5000/api/notes', newNote, { headers: { 'x-auth-token': token } });
            // After adding, we refetch to get updated list/pagination data
            fetchNotes(); 
            resetForm();
            setMessage('Note added successfully!');
        } catch (err) { /* ... */ }
    };

    const handleUpdateNote = async () => {
        try {
            const updatedNoteData = { title, content, notebook };
            await axios.put(`http://localhost:5000/api/notes/${editingNoteId}`, updatedNoteData, { headers: { 'x-auth-token': token } });
            fetchNotes(); // Refetch notes to update the list
            resetForm();
            setMessage('Note updated successfully!');
        } catch (err) { /* ... */ }
    };

    const startEditing = (note) => {
        setTitle(note.title);
        setContent(note.content);
        setNotebook(note.notebook || 'General');
        setEditingNoteId(note._id);
        window.scrollTo(0, 0); 
    };
    
    const cancelEditing = () => { resetForm(); };
    
    const onSubmit = async (e) => {
        e.preventDefault();
        if (editingNoteId) { await handleUpdateNote(); } else { await handleAddNote(); }
    };

    const deleteNote = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/notes/${id}`, { headers: { 'x-auth-token': token } });
            fetchNotes(); // Refetch notes to update the list
        } catch (err) { console.error(err); }
    };

    // --- Filtering, Search, Pagination Logic ---
    
    // Calculates unique notebooks from the currently loaded notes (for the dropdown list)
    const uniqueNotebooks = useMemo(() => {
        const notebooks = notes.map(note => note.notebook || 'General');
        return ['All Notes', ...new Set(notebooks)];
    }, [notes]); 
    
    // Handlers that reset the page number when filters/search terms change
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); 
    };

    const handleNotebookFilterChange = (e) => {
        setFilterNotebook(e.target.value);
        setCurrentPage(1); 
    };
    
    // Pagination Handlers
    const handleNextPage = () => {
        if (currentPage < totalPages) { setCurrentPage(currentPage + 1); }
    };

    const handlePrevPage = () => {
        if (currentPage > 1) { setCurrentPage(currentPage - 1); }
    };
    

    // --- Render ---
    return (
        <div className="dashboard-layout">
            
            {/* Left Column: Notes Management */}
            <div className="notes-section">
                <h1>{editingNoteId ? 'Edit Note' : 'Create New Note'}</h1>
                {message && <p>{message}</p>}

                <form onSubmit={onSubmit} style={{ marginBottom: '30px' }}>
                    <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <input type="text" placeholder="Notebook Name (e.g., Physics 101)" value={notebook} onChange={(e) => setNotebook(e.target.value)} />
                    <ReactQuill theme="snow" value={content} onChange={setContent} placeholder="Write your notes here..." style={{height: '200px', marginBottom: '50px'}} />
                    <button type="submit" style={{ marginTop: '20px' }}>{editingNoteId ? 'Save Changes' : 'Add Note'}</button>
                    {editingNoteId && (<button type="button" onClick={cancelEditing} style={{ background: '#ccc', color: '#333', marginLeft: '10px' }}>Cancel Edit</button>)}
                </form>

                <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <strong>Filter: </strong>
                        <select onChange={handleNotebookFilterChange} value={filterNotebook || 'All Notes'} style={{ padding: '10px', marginLeft: '10px' }} >
                            {uniqueNotebooks.map(nb => (<option key={nb} value={nb}>{nb}</option>))}
                        </select>
                    </div>
                    <input type="text" placeholder="Search notes..." style={{ width: '50%', padding: '10px' }} value={searchTerm} onChange={handleSearchChange} />
                </div>

                <div className="notes-list">
                    {notes.map(note => (<NoteItem key={note._id} note={note} onDelete={deleteNote} onEdit={startEditing} />))}
                </div>

                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <button onClick={handlePrevPage} disabled={currentPage === 1}> Previous Page </button>
                    <span style={{ margin: '0 15px' }}> Page {currentPage} of {totalPages} </span>
                    <button onClick={handleNextPage} disabled={currentPage === totalPages}> Next Page </button>
                </div>
            </div>
        </div>
    );
};

export default NotesDashboard;
