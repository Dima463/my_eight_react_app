import { createContext, useContext, useEffect, useState } from 'react';

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  const toggleTodo = (id) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const editTodo = (id, newText) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  const clearCompleted = () => setTodos((prev) => prev.filter((t) => !t.completed));

  const filteredTodos = todos.filter((t) => (filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true));
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <TodoContext.Provider value={{ todos, filteredTodos, filter, setFilter, activeCount, completedCount, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be inside TodoProvider');
  return ctx;
}
