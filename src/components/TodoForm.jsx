import { useState } from 'react';
import { useTodos } from '../context/TodoContext.jsx';

export default function TodoForm() {
  const [text, setText] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Что нужно сделать?..." className="todo-form__input" />
      <button type="submit" className="todo-form__btn">Добавить</button>
    </form>
  );
}
