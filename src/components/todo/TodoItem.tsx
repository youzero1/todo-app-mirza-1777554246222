import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types/index';
import { formatDate } from '@/lib/utils';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  function handleEdit() {
    setIsEditing(true);
    setEditValue(todo.text);
  }

  function handleSave() {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    }
    setIsEditing(false);
  }

  function handleCancel() {
    setEditValue(todo.text);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      <div className={styles.content}>
        {isEditing ? (
          <input
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <>
            <span className={clsx(styles.text, todo.completed && styles.textDone)}>
              {todo.text}
            </span>
            <span className={styles.date}>{formatDate(todo.createdAt)}</span>
          </>
        )}
      </div>

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button className={clsx(styles.actionBtn, styles.saveBtn)} onClick={handleSave} aria-label="Save">
              <Check size={15} />
            </button>
            <button className={clsx(styles.actionBtn, styles.cancelBtn)} onClick={handleCancel} aria-label="Cancel">
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            {!todo.completed && (
              <button className={clsx(styles.actionBtn, styles.editBtn)} onClick={handleEdit} aria-label="Edit">
                <Pencil size={15} />
              </button>
            )}
            <button className={clsx(styles.actionBtn, styles.deleteBtn)} onClick={() => onDelete(todo.id)} aria-label="Delete">
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
