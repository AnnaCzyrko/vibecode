import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useAutosave } from './useAutosave';
import type { Todo } from '../types/todo';

const sampleTodos: Todo[] = [
  { id: '1', title: 'Zadanie', completed: false, createdAt: Date.now() },
];

describe('useAutosave', () => {
  it('reports "saved" when the save function succeeds', async () => {
    const save = vi.fn().mockReturnValue(true);
    const { result } = renderHook(() => useAutosave(sampleTodos, save));

    await waitFor(() => expect(result.current).toBe('saved'));
    expect(save).toHaveBeenCalledWith(sampleTodos);
  });

  it('reports "error" when the save function fails', async () => {
    const save = vi.fn().mockReturnValue(false);
    const { result } = renderHook(() => useAutosave(sampleTodos, save));

    await waitFor(() => expect(result.current).toBe('error'));
  });

  it('re-runs the save function whenever todos change', async () => {
    const save = vi.fn().mockReturnValue(true);
    const { rerender } = renderHook(({ todos }) => useAutosave(todos, save), {
      initialProps: { todos: sampleTodos },
    });

    await waitFor(() => expect(save).toHaveBeenCalledTimes(1));

    const updated: Todo[] = [...sampleTodos, { id: '2', title: 'Nowe', completed: false, createdAt: Date.now() }];
    rerender({ todos: updated });

    await waitFor(() => expect(save).toHaveBeenCalledTimes(2));
    expect(save).toHaveBeenLastCalledWith(updated);
  });
});
