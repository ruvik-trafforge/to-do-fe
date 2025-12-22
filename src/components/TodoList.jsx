import { useState, useEffect } from 'react';
import axios from 'axios';

// const API_URL = 'http://localhost:8080/api/todos';
const API_URL = 'http://34.144.227.213/api/todos';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState('');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const response = await axios.get(API_URL);
            setTodos(response.data);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    };

    const addTodo = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        try {
            const response = await axios.post(API_URL, { text });
            setTodos([response.data, ...todos]);
            setText('');
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    };

    const toggleComplete = async (id, completed) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, { completed: !completed });
            setTodos(todos.map(todo => (todo._id === id ? response.data : todo)));
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setTodos(todos.filter(todo => todo._id !== id));
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    };

    return (
        <div className="todo-container">
            <form className="input-group" onSubmit={addTodo}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What needs to be done?"
                />
                <button type="submit" className="add-btn">Add</button>
            </form>

            <ul>
                {todos.map((todo) => (
                    <li key={todo._id} className={todo.completed ? 'completed' : ''}>
                        <div
                            className="checkbox"
                            onClick={() => toggleComplete(todo._id, todo.completed)}
                        ></div>
                        <span
                            className="todo-text"
                            onClick={() => toggleComplete(todo._id, todo.completed)}
                        >
                            {todo.text}
                        </span>
                        <button
                            className="delete-btn"
                            onClick={() => deleteTodo(todo._id)}
                        >
                            ✕
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;
