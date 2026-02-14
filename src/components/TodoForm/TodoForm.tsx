import { useState, type FC } from "react"
import { PRIORITY_LIST } from "../../constants";
import type { Priorities, TodoFormProps } from "../../types/todo";
import styles from '../../App.module.css'

const TodoForm: FC<TodoFormProps> = ({ createTodo }) => {
    // const { createTodo } = useTodos();
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [priority, setPriority] = useState<Priorities>('low');
    const [errors, setErrors] = useState<{
        title?: string;
        description?: string;
    }>({});

    const handleClickReset = () => {
        setTitle("");
        setDescription("");
        setPriority("low");
        setErrors({});
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const newErrors: typeof errors = {};

        if (!title.trim()) {
            newErrors.title = "Title is required";
        }

        if (!description.trim()) {
            newErrors.description = "Description is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        await createTodo({
            title,
            description,
            completed: false,
            priority
        });

        handleClickReset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.bl_title}>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Введіть завдання" />
                {errors.title && (
                    <p>Поле не повинно бути порожнім</p>
                )}
            </div>

            <div className={styles.bl_description}>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Введіть опис завдання"
                />
                {errors.description && (
                    <p style={{ color: "red" }}>{errors.description}</p>
                )}
            </div>

            <div className={styles.bl_priority}>
                {PRIORITY_LIST.map((p) => (
                    <label key={p.value}>
                        <input
                            type="radio"
                            name="priority"
                            value={p.value}
                            checked={priority === p.value}
                            onChange={() => setPriority(p.value)}
                        />
                        {p.label}
                    </label>
                ))}
            </div>

            <div className={styles.bl_buttons}>
                <button className={styles.btn_reset} type="button" onClick={handleClickReset}>Відмінити</button>
                <button className={styles.btn_submit} type="submit">Створити завдання</button>
            </div>
        </form>
    )
}

export default TodoForm