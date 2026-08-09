import { useEffect, useState } from 'react';
import type { Todo } from '../types/todo';

export type SaveStatus = 'idle' | 'saved' | 'error';

export function useAutosave(todos: Todo[], save: (todos: Todo[]) => boolean): SaveStatus {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');

  useEffect(() => {
    const success = save(todos);
    setSaveStatus(success ? 'saved' : 'error');
  }, [todos, save]);

  return saveStatus;
}
