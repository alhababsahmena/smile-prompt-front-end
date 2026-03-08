
// src/App.js (OPTIONAL – only if you’re actually using it)
import React, { useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loginSuccess, logout, updateAccessToken } from './redux/auth/authSlice';
import LoginForm from './components/LoginForm';

const BASE_URL = process.env.REACT_APP_API_BASE_URL;

const App = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/tasks/')
            .then(response => {
                setTasks(response?.data || []);  // Handle undefined safely
            })
            .catch(error => {
                console.error('Error fetching tasks:', error);
                setTasks([]);  // Fallback to empty array on error
            });
    }, []);

    return (
        <div>
            <h1>Task List</h1>
            <ul>
                {tasks.map(task => (
                    <li key={task.id}>
                        {task.title} - {task.completed ? 'Completed' : 'Incomplete'}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default App;
