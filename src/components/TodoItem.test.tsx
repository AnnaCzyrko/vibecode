import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

const todo: Todo = {
  id: '1',
  title: 'Napisać testy',
  completed: false,
  createdAt: Date.now(),
};

describe('TodoItem', () => {
  it('renders the title and an unchecked checkbox', () => {
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);

    expect(screen.getByText('Napisać testy')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('calls onToggle when the checkbox is clicked', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} onEdit={vi.fn()} />);

    await user.click(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when the delete button is clicked', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} onEdit={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /usuń/i }));

    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('enters edit mode and calls onEdit with the new title on save', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />);

    await user.click(screen.getByRole('button', { name: /edytuj/i }));
    const input = screen.getByDisplayValue('Napisać testy');
    await user.clear(input);
    await user.type(input, 'Zaktualizowany tytuł');
    await user.click(screen.getByRole('button', { name: 'Zapisz' }));

    expect(onEdit).toHaveBeenCalledWith('1', 'Zaktualizowany tytuł');
  });

  it('discards changes when edit is cancelled', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />);

    await user.click(screen.getByRole('button', { name: /edytuj/i }));
    const input = screen.getByDisplayValue('Napisać testy');
    await user.clear(input);
    await user.type(input, 'Coś innego');
    await user.click(screen.getByRole('button', { name: 'Anuluj' }));

    expect(onEdit).not.toHaveBeenCalled();
    expect(screen.getByText('Napisać testy')).toBeInTheDocument();
  });

  it('applies the completed class when the todo is done', () => {
    render(
      <TodoItem
        todo={{ ...todo, completed: true }}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />,
    );

    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});
