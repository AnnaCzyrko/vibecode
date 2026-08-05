import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TodoForm } from './TodoForm';

describe('TodoForm', () => {
  it('calls onAdd with the entered title and clears the input', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Co trzeba zrobić?');
    await user.type(input, 'Nowe zadanie');
    await user.click(screen.getByRole('button', { name: 'Dodaj' }));

    expect(onAdd).toHaveBeenCalledWith('Nowe zadanie');
    expect(input).toHaveValue('');
  });

  it('does not call onAdd for a whitespace-only title', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    await user.type(screen.getByPlaceholderText('Co trzeba zrobić?'), '   ');
    await user.click(screen.getByRole('button', { name: 'Dodaj' }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  it('disables the submit button when the input is empty', () => {
    render(<TodoForm onAdd={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Dodaj' })).toBeDisabled();
  });
});
