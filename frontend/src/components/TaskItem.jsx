// components/TaskItem.jsx
import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
    const taskStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        borderBottom: '1px solid #ccc',
        textDecoration: task.isCompleted ? 'line-through' : 'none',
        backgroundColor: task.isCompleted ? '#e9ecef' : '#fff',
    };

    return (
        <div style={taskStyle}>
            <div style={{display: 'flex', alignItems: 'center'}}>
                <input 
                    type="checkbox" 
                    checked={task.isCompleted} 
                    onChange={() => onToggle(task._id)}
                    style={{marginRight: '10px', cursor: 'pointer'}}
                />
                <span>{task.text}</span>
            </div>
            <button onClick={() => onDelete(task._id)} style={{ background: '#dc3545', padding: '5px 10px', marginTop: '0px' }}>
                Delete
            </button>
        </div>
    );
};

export default TaskItem;
