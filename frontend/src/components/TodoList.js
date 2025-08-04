import React, { useState, useEffect, useCallback } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [items, setItems] = useState('');
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editItems, setEditItems] = useState('');

  const navigate = useNavigate();

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert({ type: '', message: '' }), 3000);
  };

  const fetchTodos = useCallback(async () => {
    try {
      const res = await API.get('/todos');
      setTodos(res.data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
    }
  }, [navigate]);

  const createTodo = async () => {
    if (!title.trim()) return showAlert('error', 'Title is required');
    try {
      await API.post('/todos', {
        title,
        items: items.split(',').map(text => ({ text: text.trim(), completed: false }))
      });
      setTitle('');
      setItems('');
      fetchTodos();
      showAlert('success', 'Todo created successfully');
    } catch (err) {
      showAlert('error', 'Failed to create todo');
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      fetchTodos();
      showAlert('success', 'Todo deleted successfully');
    } catch (err) {
      showAlert('error', 'Failed to delete todo');
    }
  };

  const toggleItemCompletion = async (todoId, index) => {
    try {
      await API.put(`/todos/${todoId}/item/${index}/toggle`);
      fetchTodos();
    } catch (err) {
      showAlert('error', 'Failed to update item');
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditItems(todo.items.map(i => i.text).join(', '));
  };

  const saveEdit = async () => {
    try {
      await API.put(`/todos/${editingId}`, {
        title: editTitle,
        items: editItems.split(',').map(text => ({ text: text.trim(), completed: false }))
      });
      setEditingId(null);
      setEditTitle('');
      setEditItems('');
      fetchTodos();
      showAlert('success', 'Todo updated successfully');
    } catch (err) {
      showAlert('error', 'Failed to update todo');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <div style={{ backgroundColor: '#f4f6f8', minHeight: '100vh', padding: '20px' }}>

      {/* Alert Box */}
      {alert.message && (
        <div style={{
          marginBottom: '15px',
          padding: '10px',
          borderRadius: '5px',
          color: alert.type === 'success' ? '#155724' : '#721c24',
          backgroundColor: alert.type === 'success' ? '#d4edda' : '#f8d7da'
        }}>
          {alert.message}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>My Todo Lists</h2>
        <button onClick={handleLogout} style={{ background: '#dc3545', color: '#fff', padding: '8px', border: 'none', borderRadius: '5px' }}>
          Logout
        </button>
      </div>

      {/* Add Todo */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input type="text" placeholder="Todo List Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 1, padding: '10px' }} />
        <input type="text" placeholder="Items (comma separated)" value={items} onChange={(e) => setItems(e.target.value)} style={{ flex: 2, padding: '10px' }} />
        <button onClick={createTodo} style={{ background: '#007bff', color: '#fff', padding: '10px', border: 'none', borderRadius: '5px' }}>Add</button>
      </div>

      {/* Todo Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
        {todos.map((todo) => (
          <div key={todo._id} style={{ background: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            {editingId === todo._id ? (
              <>
                <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '5px' }} />
                <input type="text" value={editItems} onChange={(e) => setEditItems(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '5px' }} />
                <button onClick={saveEdit} style={{ background: '#28a745', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '5px' }}>Save</button>
              </>
            ) : (
              <>
                <h3>{todo.title}</h3>
                <p style={{ fontSize: '12px', color: '#888' }}>Created: {new Date(todo.createdAt).toLocaleDateString()}</p>
                <ul style={{ paddingLeft: '20px' }}>
                  {todo.items.map((item, index) => (
                    <li key={index} style={{ color: item.completed ? '#888' : '#000', textDecoration: item.completed ? 'line-through' : 'none' }}>
                      <input type="checkbox" checked={item.completed} onChange={() => toggleItemCompletion(todo._id, index)} style={{ marginRight: '8px' }} />
                      {item.text}
                    </li>
                  ))}
                </ul>
                <button onClick={() => startEdit(todo)} style={{ background: '#ffc107', marginRight: '5px', padding: '5px', border: 'none', borderRadius: '5px' }}>Edit</button>
                <button onClick={() => deleteTodo(todo._id)} style={{ background: '#dc3545', color: '#fff', padding: '5px', border: 'none', borderRadius: '5px' }}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
