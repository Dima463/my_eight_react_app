import { useTodos } from '../context/TodoContext.jsx';
import TodoItem from './TodoItem.jsx';

export default function TodoList() {
  const { filteredTodos, filter } = useTodos();

  if (filteredTodos.length === 0) {
    const emptyText =
      filter === 'active'
        ? 'Активных задач нет'
        : filter === 'completed'
        ? 'Выполненных задач пока нет'
        : 'Задач пока нет. Добавьте первую!';
    return <p className="empty-msg">{emptyText}</p>;
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
