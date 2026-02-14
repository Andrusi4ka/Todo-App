import type { FC } from "react";
import type { Todo } from "../../types/todo";
import styles from '../../App.module.css';

interface TodoListProps {
    todos: Todo[];
    toggleTodo: (todo: Todo) => void;
    deleteTodo: (id: string) => void;
}

const priorityIcon: Record<Todo["priority"], string> = {
    high: "🔴",
    medium: "🟢",
    low: "🟡",
};

const TodoList: FC<TodoListProps> = ({
    todos,
    toggleTodo,
    deleteTodo,
}) => {
    if (todos.length === 0) {
        return;
    }

    return (
        <div className={styles.bl_list}>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <div className={styles.bl_list_todos}>
                            <p>
                                <span>{priorityIcon[todo.priority]}</span>
                                {todo.title}{" "}
                            </p>
                            {todo.description}{" "}
                        </div>
                        <div className={styles.bl_list_buttons}>
                            <button
                                className={styles.btn_toggle_todo}
                                data-status={todo.completed ? "completed" : "active"}
                                disabled={todo.completed}
                                onClick={() => toggleTodo(todo)}
                            >
                                {todo.completed ? "Виконано" : "Виконати"}
                            </button>
                            <button className={styles.btn_delete_todo}
                                onClick={() => {
                                    if (window.confirm("Ти впевнений, що хочеш видалити це завдання?")) {
                                        deleteTodo(todo.id);
                                    }
                                }}
                            >
                                Видалити
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;
