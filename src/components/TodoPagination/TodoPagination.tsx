import type { FC } from "react";
import type { Pagination } from "../../types/todo";
import styles from "../../App.module.css";

interface TodoPaginationProps {
    pagination: Pagination;
    setPaginationParams: React.Dispatch<
        React.SetStateAction<Pagination>
    >;
    todosLength: number;
}

const TodoPagination: FC<TodoPaginationProps> = ({
    pagination,
    setPaginationParams,
    todosLength,
}) => {
    const isFirstPage = pagination.page === 1;
    const isLastPage = todosLength < pagination.limit;

    if (isFirstPage && isLastPage) {
        return null;
    }

    return (
        <div className={styles.bl_pagination}>
            <button
                className={styles.btn_step}
                disabled={isFirstPage}
                onClick={() =>
                    setPaginationParams((prev) => ({
                        ...prev,
                        page: prev.page - 1,
                    }))
                }
            >
                <i className="fa-solid fa-angle-left"></i>
            </button>

            <span>Сторінка {pagination.page}</span>

            <button
                className={styles.btn_step}
                disabled={isLastPage}
                onClick={() =>
                    setPaginationParams((prev) => ({
                        ...prev,
                        page: prev.page + 1,
                    }))
                }
            >
                <i className="fa-solid fa-angle-right"></i>
            </button>
        </div>
    );
};

export default TodoPagination;
