import { useState } from 'react';
import type { FormEvent } from 'react';

interface TodoFormProps {
  onAdd: (title: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="new-todo" className="visually-hidden">
        Nowe zadanie
      </label>
      <input
        id="new-todo"
        type="text"
        placeholder="Co trzeba zrobić?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        autoComplete="off"
      />
      <button type="submit" disabled={!title.trim()}>
        Dodaj
      </button>
    </form>
  );
}
