import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

export default function App() {
  return (
    <main className="todo-app">
      <header className="todo-app__header">
        <h1>Список задач (ToDo SPA)</h1>
        <p className="todo-app__hint">Двойной клик по задаче — редактировать</p>
      </header>
      <TodoForm />
      <TodoFilters />
      <TodoList />
    </main>
  );
}
