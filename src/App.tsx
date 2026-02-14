import "./App.css";
import TodoFilters from "./components/TodoFilters/TodoFilters";
import TodoForm from "./components/TodoForm/TodoForm";
import useTodos from "./hooks/useTodos";
import styles from "./App.module.css";
import TodoList from "./components/TodoList/TodoList";
import TodoPagination from "./components/TodoPagination/TodoPagination";

function App() {
  const {
    todos,
    createTodo,
    setFilters,
    sort,
    setSort,
    deleteTodo,
    toggleTodo,
    filters,
    setPaginationParams,
    pagination,
  } = useTodos();

  return (
    <div className={styles.main}>
      <h1>Список завдань</h1>

      <TodoForm createTodo={createTodo} />

      <TodoFilters
        setFilters={setFilters}
        sort={sort}
        setSort={setSort}
        filters={filters}
        pagination={pagination}
        setPaginationParams={setPaginationParams}
      />

      {todos.length === 0 && (
        <p className={styles.not_found}>
          Завдань не знайдено 😒
        </p>
      )}

      <TodoList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />

      <TodoPagination
        pagination={pagination}
        setPaginationParams={setPaginationParams}
        todosLength={todos.length}
      />
    </div>
  );
}

export default App;
