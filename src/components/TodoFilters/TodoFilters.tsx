import { useEffect, useState, type FC } from "react";
import { FILTERS_BUTTONS, SORTED_BUTTONS, STATUS_BUTTONS } from "../../constants";
import type { TodoFilterValues, TodoFiltersProps } from "../../types/todo";
import styles from '../../App.module.css';

const TodoFilters: FC<TodoFiltersProps> = ({ setFilters, setSort, sort, filters, pagination, setPaginationParams }) => {

    const [search, setSearch] = useState<string>("");

    const handleChangeSort = (field: "createdAt" | "title" | "priority") => {
        if (sort.field === field) {

            setSort({ field, order: sort.order === "asc" ? "desc" : "asc" });
        } else {
            setSort({ field, order: "desc" });
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            // if (search !== "") {
            setFilters({ search });
            // }
        }, 300);

        return () => clearTimeout(timer);
    }, [search, setFilters]);

    return (
        <div className={styles.bl_filter}>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Пошук..."
            />



            <div className={styles.bl_priority_filter}>
                {FILTERS_BUTTONS.map((filter) => (
                    <label key={filter.value}>
                        <input
                            type="radio"
                            name="priority"
                            value={filter.value}
                            checked={filters.priority === filter.value}
                            onChange={() =>
                                setFilters({ priority: filter.value as TodoFilterValues["priority"] })
                            }
                        />
                        {filter.label}
                    </label>
                ))}
            </div>

            <div className={styles.bl_status_filter}>
                {STATUS_BUTTONS.map((status) => (
                    <label key={status.value}>
                        <input
                            type="radio"
                            name="status"
                            value={status.value}
                            checked={filters.completed === status.value}
                            onChange={() =>
                                setFilters({
                                    completed: status.value as TodoFilterValues["completed"]
                                })
                            }
                        />
                        {status.label}
                    </label>
                ))}
            </div>

            <div className={styles.bl_buttons_show_filter}>
                <div className={styles.bl_buttons_filter}>
                    {SORTED_BUTTONS.map((option) => {
                        const isActive = sort.field === option.value;
                        return (
                            <button
                                key={option.value}
                                onClick={() => handleChangeSort(option.value)}
                                data-active={sort.field === option.value}
                            >
                                {option.label}
                                {isActive && (
                                    sort.order === "asc" ? " (A-Ь)" : " (Ь-A)"
                                )}
                            </button>
                        );
                    })}
                </div>
                <div className={styles.bl_show_filter}>
                    <span>Показати: </span>
                    <select
                        value={pagination.limit}
                        onChange={(e) =>
                            setPaginationParams((prev) => ({
                                ...prev,
                                limit: Number(e.target.value),
                                page: 1,
                            }))
                        }
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TodoFilters;