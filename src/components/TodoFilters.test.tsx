import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TodoFilters } from './TodoFilters';

describe('TodoFilters', () => {
  it('shows the active todo count', () => {
    render(
      <TodoFilters
        filter="all"
        onFilterChange={vi.fn()}
        activeCount={3}
        completedCount={1}
        onClearCompleted={vi.fn()}
      />,
    );

    expect(screen.getByText('3 zadań do zrobienia')).toBeInTheDocument();
  });

  it('uses singular wording for a single active todo', () => {
    render(
      <TodoFilters
        filter="all"
        onFilterChange={vi.fn()}
        activeCount={1}
        completedCount={0}
        onClearCompleted={vi.fn()}
      />,
    );

    expect(screen.getByText('1 zadanie do zrobienia')).toBeInTheDocument();
  });

  it('calls onFilterChange with the selected filter', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();
    render(
      <TodoFilters
        filter="all"
        onFilterChange={onFilterChange}
        activeCount={0}
        completedCount={0}
        onClearCompleted={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Aktywne' }));

    expect(onFilterChange).toHaveBeenCalledWith('active');
  });

  it('disables clearing completed todos when there are none', () => {
    render(
      <TodoFilters
        filter="all"
        onFilterChange={vi.fn()}
        activeCount={0}
        completedCount={0}
        onClearCompleted={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: /wyczyść ukończone/i })).toBeDisabled();
  });

  it('calls onClearCompleted when clicked', async () => {
    const user = userEvent.setup();
    const onClearCompleted = vi.fn();
    render(
      <TodoFilters
        filter="all"
        onFilterChange={vi.fn()}
        activeCount={0}
        completedCount={2}
        onClearCompleted={onClearCompleted}
      />,
    );

    await user.click(screen.getByRole('button', { name: /wyczyść ukończone/i }));

    expect(onClearCompleted).toHaveBeenCalled();
  });
});
