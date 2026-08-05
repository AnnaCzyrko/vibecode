import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Todo } from '../types/todo';
import { loadTodos, saveTodos } from './todoStorage';

const STORAGE_KEY = 'todo-app:todos';

const sampleTodo: Todo = {
  id: '1',
  title: 'Przetestować aplikację',
  completed: false,
  createdAt: 1700000000000,
};

afterEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('loadTodos', () => {
  it('returns an empty array when nothing is stored', () => {
    expect(loadTodos()).toEqual([]);
  });

  it('returns previously saved todos', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([sampleTodo]));

    expect(loadTodos()).toEqual([sampleTodo]);
  });

  it('returns an empty array when stored JSON is corrupted', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not valid json');

    expect(loadTodos()).toEqual([]);
  });

  it('returns an empty array when stored data has an unexpected shape', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([{ foo: 'bar' }]));

    expect(loadTodos()).toEqual([]);
  });

  it('returns an empty array when storage access throws', () => {
    vi.spyOn(window.localStorage.__proto__, 'getItem').mockImplementation(() => {
      throw new Error('storage unavailable');
    });

    expect(loadTodos()).toEqual([]);
  });
});

describe('saveTodos', () => {
  it('persists todos and returns true on success', () => {
    const result = saveTodos([sampleTodo]);

    expect(result).toBe(true);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')).toEqual([sampleTodo]);
  });

  it('returns false when storage write throws (e.g. quota exceeded)', () => {
    vi.spyOn(window.localStorage.__proto__, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(saveTodos([sampleTodo])).toBe(false);
  });
});
