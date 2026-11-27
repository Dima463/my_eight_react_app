import { useTodos } from '../context/TodoContext.jsx';

const FILTERS = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'completed', label: 'Выполненные' },
];

export default function TodoFilters() {
  const { filter, setFilter, activeCount, completedCount, clearCompleted } = useTodos();

  return (
    <div className="todo-controls">
      <span className="todo-controls__count">
        Осталось дел: <strong>{activeCount}</strong>
      </span>
      <div className="todo-filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={filter === item.id ? 'filter-btn active' : 'filter-btn'}
          >
            {item.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button type="button" onClick={clearCompleted} className="clear-btn">
          Очистить выполненные ({completedCount})
        </button>
      )}
    </div>
  );
}
