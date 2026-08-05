import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useTodos } from './useTodos';

afterEach(() => {
  window.localStorage.clear();
});

describe('useTodos', () => {
  it('starts empty when there is nothing in storage', () => {
    const { result } = renderHook(() => useTodos());

    expect(result.current.todos).toEqual([]);
  });

  it('adds a todo with a trimmed title', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('  Kupić kawę  ');
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0]).toMatchObject({ title: 'Kupić kawę', completed: false });
  });

  it('ignores an empty or whitespace-only title', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('   ');
    });

    expect(result.current.todos).toHaveLength(0);
  });

  it('toggles completion status', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Zadanie');
    });
    const id = result.current.todos[0].id;

    act(() => {
      result.current.toggleTodo(id);
    });

    expect(result.current.todos[0].completed).toBe(true);

    act(() => {
      result.current.toggleTodo(id);
    });

    expect(result.current.todos[0].completed).toBe(false);
  });

  it('deletes a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Do usunięcia');
    });
    const id = result.current.todos[0].id;

    act(() => {
      result.current.deleteTodo(id);
    });

    expect(result.current.todos).toEqual([]);
  });

  it('edits a todo title', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Stary tytuł');
    });
    const id = result.current.todos[0].id;

    act(() => {
      result.current.editTodo(id, 'Nowy tytuł');
    });

    expect(result.current.todos[0].title).toBe('Nowy tytuł');
  });

  it('clears only completed todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Aktywne');
      result.current.addTodo('Ukończone');
    });
    const completedId = result.current.todos[1].id;

    act(() => {
      result.current.toggleTodo(completedId);
    });
    act(() => {
      result.current.clearCompleted();
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Aktywne');
  });

  it('persists todos to localStorage and reports save status', async () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Zapisane zadanie');
    });

    await waitFor(() => expect(result.current.saveStatus).toBe('saved'));

    const stored = JSON.parse(window.localStorage.getItem('todo-app:todos') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe('Zapisane zadanie');
  });

  it('loads todos previously saved by another hook instance', () => {
    const first = renderHook(() => useTodos());
    act(() => {
      first.result.current.addTodo('Trwałe zadanie');
    });

    const second = renderHook(() => useTodos());

    expect(second.result.current.todos).toHaveLength(1);
    expect(second.result.current.todos[0].title).toBe('Trwałe zadanie');
  });
});
