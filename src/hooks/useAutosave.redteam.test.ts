import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useAutosave } from './useAutosave';
import type { Todo } from '../types/todo';

const sampleTodos: Todo[] = [
  { id: '1', title: 'Zadanie', completed: false, createdAt: Date.now() },
];

describe('useAutosave — Red Team audit: edge cases', () => {
  it('FINDING 1: re-invokes save when only the save reference changes, even if todos are identical (no memoization guard)', async () => {
    const save = vi.fn().mockReturnValue(true);
    const { rerender } = renderHook(({ saveFn }) => useAutosave(sampleTodos, saveFn), {
      initialProps: { saveFn: save },
    });
    await waitFor(() => expect(save).toHaveBeenCalledTimes(1));

    // Simulate a consumer passing an inline, unmemoized function on every render.
    const newSaveRef = vi.fn().mockReturnValue(true);
    rerender({ saveFn: newSaveRef });

    await waitFor(() => expect(newSaveRef).toHaveBeenCalledTimes(1));
    // The hook re-persisted data that never actually changed, purely because of a
    // new function identity — a caller that forgets useCallback triggers redundant
    // (and, for a real backend, potentially costly) writes on every render.
  });

  it('FINDING 2: silently reports "saved" if save returns a Promise instead of a boolean (runtime contract is not enforced)', async () => {
    // The type signature promises `(todos: Todo[]) => boolean`, but nothing at
    // runtime stops a caller from passing an async function. A Promise object
    // is truthy, so the hook happily reports success even when the underlying
    // save eventually fails or hasn't resolved yet.
    const asyncSaveThatWillFail = (() => Promise.resolve(false)) as unknown as (
      todos: Todo[],
    ) => boolean;

    const { result } = renderHook(() => useAutosave(sampleTodos, asyncSaveThatWillFail));

    await waitFor(() => expect(result.current).toBe('saved'));
    // BUG: status is 'saved' even though the real save resolved to `false`.
  });

  it('FINDING 3: reports "error" immediately on mount if storage is broken, before any user action took place', async () => {
    const brokenSave = vi.fn().mockReturnValue(false);

    const { result } = renderHook(() => useAutosave(sampleTodos, brokenSave));

    await waitFor(() => expect(result.current).toBe('error'));
    expect(brokenSave).toHaveBeenCalledTimes(1);
    // A user who just opened the app (having done nothing yet) can see an
    // "error" status immediately — the hook doesn't distinguish "failed to
    // persist a user action" from "failed to persist on load".
  });

  it('FINDING 4: an empty todos array is treated as a normal save, indistinguishable from "nothing to save yet"', async () => {
    const save = vi.fn().mockReturnValue(true);

    const { result } = renderHook(() => useAutosave([], save));

    await waitFor(() => expect(result.current).toBe('saved'));
    expect(save).toHaveBeenCalledWith([]);
    // Deleting the last todo and never having added one look identical from
    // outside the hook — save([]) is called in both cases with status
    // 'saved', so no consumer can tell "user cleared everything" apart from
    // "nothing was ever loaded".
  });

  it('FINDING 5: does not guard against unmounted-component state updates if save becomes asynchronous', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    let resolveSave: (value: boolean) => void = () => {};
    const slowSave = vi.fn(
      () =>
        new Promise<boolean>((resolve) => {
          resolveSave = resolve;
        }) as unknown as boolean,
    );

    const { unmount } = renderHook(() => useAutosave(sampleTodos, slowSave));
    unmount();
    resolveSave(true);
    await Promise.resolve();

    // No cleanup/cancellation logic exists in useAutosave: if `save` is ever
    // swapped for something async, resolving after unmount would attempt
    // setState on an unmounted component (React dev warning / memory-leak
    // risk). This test documents the missing safeguard rather than asserting
    // a crash, since the current synchronous contract happens to mask it.
    errorSpy.mockRestore();
  });
});
