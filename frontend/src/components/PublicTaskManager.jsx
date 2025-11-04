// components/PublicTaskManager.jsx
import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem'; // Reusing the TaskItem component

const PublicTaskManager = () => {
    // Tasks will be stored in local storage instead of the database
    const [tasks, setTasks] = useState([]);
    const [newTaskText, setNewTaskText] = useState('');

    // Load tasks from Local Storage on mount
    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('publicTasks')) || [];
        setTasks(storedTasks);
    }, []);

    // Save tasks to Local Storage whenever tasks state changes
    useEffect(() => {
        localStorage.setItem('publicTasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;

        const newTask = {
            _id: Date.now(), // Generate a simple unique ID
            text: newTaskText,
            isCompleted: false,
        };
        setTasks([newTask, ...tasks]);
        setNewTaskText('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task => 
            task._id === id ? { ...task, isCompleted: !task.isCompleted } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task._id !== id));
    };

    return (
        <div className="tasks-section" style={{ maxWidth: '500px', margin: 'auto', marginTop: '20px' }}>
            <h2>Public To-Do List</h2>
            <p>Tasks stored locally on your browser.</p>
            <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Add a new task..." 
                    value={newTaskText} 
                    onChange={(e) => setNewTaskText(e.target.value)} 
                    required 
                />
                <button type="submit" style={{width: '100%'}}>Add Task</button>
            </form>
            <div className="task-list">
                {tasks.map(task => (
                    // Use a key that works for local storage IDs (strings or numbers)
                    <TaskItem key={task._id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
                ))}
            </div>
        </div>
    );
};

export default PublicTaskManager;
