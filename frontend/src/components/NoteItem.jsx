import React from 'react';

// Accept the new onEdit function from props
const NoteItem = ({ note, onDelete, onEdit }) => { 
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
      <h3>{note.title}</h3>
      <div dangerouslySetInnerHTML={{ __html: note.content }} />
      <small>Last updated: {new Date(note.updatedAt).toLocaleDateString()}</small>
      
      {/* Add the Edit button */}
      <button onClick={() => onEdit(note)} style={{ marginLeft: '10px', background: '#28a745' }}>
        Edit
      </button>
      
      <button onClick={() => onDelete(note._id)} style={{ marginLeft: '10px', color: 'red', background: '#dc3545' }}>
        Delete
      </button>
    </div>
  );
};

export default NoteItem;
