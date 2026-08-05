import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => {
  window.localStorage.clear();
});

describe('App (integration)', () => {
  it('adds a todo, persists it to localStorage, and shows the save status', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText('Co trzeba zrobić?'), 'Zrobić zakupy');
    await user.click(screen.getByRole('button', { name: 'Dodaj' }));

    expect(screen.getByText('Zrobić zakupy')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Zapisano lokalnie'));

    const stored = JSON.parse(window.localStorage.getItem('todo-app:todos') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe('Zrobić zakupy');
  });

  it('toggles and deletes a todo', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText('Co trzeba zrobić?'), 'Do usunięcia');
    await user.click(screen.getByRole('button', { name: 'Dodaj' }));

    await user.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toBeChecked();

    await user.click(screen.getByRole('button', { name: /usuń/i }));
    expect(screen.queryByText('Do usunięcia')).not.toBeInTheDocument();
  });

  it('filters todos by active and completed state', async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const title of ['Aktywne zadanie', 'Ukończone zadanie']) {
      await user.type(screen.getByPlaceholderText('Co trzeba zrobić?'), title);
      await user.click(screen.getByRole('button', { name: 'Dodaj' }));
    }

    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]);

    await user.click(screen.getByRole('button', { name: 'Aktywne' }));
    expect(screen.getByText('Aktywne zadanie')).toBeInTheDocument();
    expect(screen.queryByText('Ukończone zadanie')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ukończone' }));
    expect(screen.queryByText('Aktywne zadanie')).not.toBeInTheDocument();
    expect(screen.getByText('Ukończone zadanie')).toBeInTheDocument();
  });

  it('loads previously saved todos on mount', async () => {
    window.localStorage.setItem(
      'todo-app:todos',
      JSON.stringify([{ id: '1', title: 'Wcześniej zapisane', completed: false, createdAt: 1 }]),
    );

    render(<App />);

    expect(await screen.findByText('Wcześniej zapisane')).toBeInTheDocument();
  });
});
