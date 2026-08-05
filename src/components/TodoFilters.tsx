import type { TodoFilter } from '../types/todo';

interface TodoFiltersProps {
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'Wszystkie' },
  { value: 'active', label: 'Aktywne' },
  { value: 'completed', label: 'Ukończone' },
];

export function TodoFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className="todo-filters">
      <span className="todo-filters__count">
        {activeCount} {activeCount === 1 ? 'zadanie' : 'zadań'} do zrobienia
      </span>
      <div className="todo-filters__buttons" role="group" aria-label="Filtruj zadania">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'is-active' : ''}
            aria-pressed={filter === value}
            onClick={() => onFilterChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="todo-filters__clear"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Wyczyść ukończone ({completedCount})
      </button>
    </div>
  );
}
