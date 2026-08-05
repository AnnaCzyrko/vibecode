import type { Todo } from '../types/todo';

const STORAGE_KEY = 'todo-app:todos';

function isTodoArray(value: unknown): value is Todo[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Todo).id === 'string' &&
        typeof (item as Todo).title === 'string' &&
        typeof (item as Todo).completed === 'boolean' &&
        typeof (item as Todo).createdAt === 'number',
    )
  );
}

export function loadTodos(): Todo[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    return isTodoArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load todos from storage', error);
    return [];
  }
}

export function saveTodos(todos: Todo[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    return true;
  } catch (error) {
    console.error('Failed to save todos to storage', error);
    return false;
  }
}
