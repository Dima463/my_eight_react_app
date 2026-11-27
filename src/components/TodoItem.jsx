import { useState } from 'react';
import { useTodos } from '../context/TodoContext.jsx';

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) editTodo(todo.id, trimmed);
    else setDraft(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setDraft(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={todo.completed ? 'todo-item completed' : 'todo-item'}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="todo-item__checkbox"
      />
      {isEditing ? (
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="todo-item__edit-input"
          autoFocus
        />
      ) : (
        <span
          className="todo-item__text"
          onDoubleClick={() => {
            setDraft(todo.text);
            setIsEditing(true);
          }}
          title="Двойной клик для редактирования"
        >
          {todo.text}
        </span>
      )}
      <button type="button" onClick={() => deleteTodo(todo.id)} className="todo-item__delete">
        Удалить
      </button>
    </li>
  );
}
