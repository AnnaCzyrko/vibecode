import { useMemo, useState } from 'react';
import type { TodoFilter } from './types/todo';
import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { TodoFilters } from './components/TodoFilters';
import './App.css';

function App() {
  const { todos, saveStatus, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } =
    useTodos();
  const [filter, setFilter] = useState<TodoFilter>('all');

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(() => todos.filter((todo) => !todo.completed).length, [todos]);
  const completedCount = todos.length - activeCount;

  return (
    <main className="app">
      <h1>Lista zadań</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      {todos.length > 0 && (
        <TodoFilters
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
      )}
      <p className="save-status" role="status" aria-live="polite">
        {saveStatus === 'saved' && 'Zapisano lokalnie'}
        {saveStatus === 'error' && 'Błąd zapisu — sprawdź ustawienia przeglądarki'}
      </p>
    </main>
  );
}

export default App;
