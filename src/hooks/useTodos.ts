import { useCallback, useState } from 'react';
import type { Todo } from '../types/todo';
import { loadTodos, saveTodos } from '../utils/todoStorage';
import { useAutosave } from './useAutosave';
import type { SaveStatus } from './useAutosave';

export type { SaveStatus } from './useAutosave';

function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export interface UseTodosResult {
  todos: Todo[];
  saveStatus: SaveStatus;
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, title: string) => void;
  clearCompleted: () => void;
}

export function useTodos(): UseTodosResult {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const saveStatus = useAutosave(todos, saveTodos);

  const addTodo = useCallback((title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: createId(), title: trimmed, completed: false, createdAt: Date.now() },
    ]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const editTodo = useCallback((id: string, title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo)));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  return { todos, saveStatus, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted };
}
