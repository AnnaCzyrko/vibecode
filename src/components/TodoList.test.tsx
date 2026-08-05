import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Todo } from '../types/todo';
import { TodoList } from './TodoList';

const todos: Todo[] = [
  { id: '1', title: 'Pierwsze', completed: false, createdAt: 1 },
  { id: '2', title: 'Drugie', completed: true, createdAt: 2 },
];

describe('TodoList', () => {
  it('shows an empty state message when there are no todos', () => {
    render(<TodoList todos={[]} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);

    expect(screen.getByText('Brak zadań do wyświetlenia.')).toBeInTheDocument();
  });

  it('renders one item per todo', () => {
    render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Pierwsze')).toBeInTheDocument();
    expect(screen.getByText('Drugie')).toBeInTheDocument();
  });
});
