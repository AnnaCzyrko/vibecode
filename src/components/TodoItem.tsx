import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);

  const startEditing = () => {
    setDraftTitle(todo.title);
    setIsEditing(true);
  };

  const commitEdit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (draftTitle.trim()) {
      onEdit(todo.id, draftTitle);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraftTitle(todo.title);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="todo-item todo-item--editing">
        <form onSubmit={commitEdit}>
          <label htmlFor={`edit-${todo.id}`} className="visually-hidden">
            Edytuj zadanie
          </label>
          <input
            id={`edit-${todo.id}`}
            type="text"
            value={draftTitle}
            autoFocus
            onChange={(event) => setDraftTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') cancelEdit();
            }}
          />
          <button type="submit" disabled={!draftTitle.trim()}>
            Zapisz
          </button>
          <button type="button" onClick={cancelEdit}>
            Anuluj
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item${todo.completed ? ' todo-item--completed' : ''}`}>
      <label className="todo-item__checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Oznacz "${todo.title}" jako ${todo.completed ? 'nieukończone' : 'ukończone'}`}
        />
        <span className="todo-item__title" onDoubleClick={startEditing}>
          {todo.title}
        </span>
      </label>
      <div className="todo-item__actions">
        <button type="button" onClick={startEditing} aria-label={`Edytuj "${todo.title}"`}>
          Edytuj
        </button>
        <button type="button" onClick={() => onDelete(todo.id)} aria-label={`Usuń "${todo.title}"`}>
          Usuń
        </button>
      </div>
    </li>
  );
}
