import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/todo/AddTodoForm';
import TodoList from '@/components/todo/TodoList';
import TodoFilter from '@/components/todo/TodoFilter';
import TodoStats from '@/components/todo/TodoStats';
import styles from './Home.module.css';

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized, get things done.</p>
        </header>

        <TodoStats
          totalCount={totalCount}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        <AddTodoForm onAdd={addTodo} />

        <div className={styles.listSection}>
          <div className={styles.listHeader}>
            <TodoFilter filter={filter} onFilterChange={setFilter} />
            {completedCount > 0 && (
              <button className={styles.clearBtn} onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </div>
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>
      </div>
    </div>
  );
}
