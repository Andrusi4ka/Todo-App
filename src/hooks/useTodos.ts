import { useCallback, useEffect, useState } from "react";
import { todoService } from "../services/todoService";
import type {
    CreateTodoDto,
    Todo,
    TodoFilterValues,
    TodoSort,
} from "../types/todo";
import {
    DEFAULT_PAGINATION,
    DEFAULT_FILTERS,
    DEFAULT_SORT,
} from "../constants";

interface TodosState {
    todos: Todo[];
    isLoading: boolean;
    error: string | null;
    total: number;
}

const useTodos = () => {
    const [state, setState] = useState<TodosState>({
        todos: [],
        isLoading: false,
        error: null,
        total: 0,
    });

    const [filtersState, setFiltersState] =
        useState<TodoFilterValues>(DEFAULT_FILTERS);

    const [sortState, setSortState] =
        useState<TodoSort>(DEFAULT_SORT);

    const [paginationParams, setPaginationParams] =
        useState(DEFAULT_PAGINATION);

    const fetchTodos = useCallback(async () => {
        setState((prev) => ({
            ...prev,
            isLoading: true,
            error: null,
        }));

        try {
            const res = await todoService.getAll({
                filters: filtersState,
                pagination: paginationParams,
                sort: sortState,
            });

            setState((prev) => ({
                ...prev,
                isLoading: false,
                todos: res.data,
                total: res.total,
            }));
        } catch {
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: "Failed to fetch",
                todos: [],
                total: 0,
            }));
        }
    }, [filtersState, paginationParams, sortState]);

    const setFilters = useCallback(
        (filters: Partial<TodoFilterValues>) => {
            setFiltersState((prev) => ({
                ...prev,
                ...filters,
            }));

            setPaginationParams((prev) => ({
                ...prev,
                page: 1,
            }));
        },
        []
    );

    const setSort = (newSort: TodoSort) => {
        setSortState(newSort);

        setPaginationParams((prev) => ({
            ...prev,
            page: 1,
        }));
    };

    const createTodo = useCallback(
        async (todo: CreateTodoDto) => {
            setState((prev) => ({
                ...prev,
                isLoading: true,
                error: null,
            }));

            try {
                await todoService.create(todo);
                await fetchTodos();
            } catch {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    error: "Failed to create a todo",
                }));
            }
        },
        [fetchTodos]
    );

    const deleteTodo = useCallback(
        async (id: string) => {
            setState((prev) => ({
                ...prev,
                isLoading: true,
                error: null,
            }));

            try {
                await todoService.delete(id);
                await fetchTodos();
            } catch {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    error: "Failed to delete",
                }));
            }
        },
        [fetchTodos]
    );

    const toggleTodo = useCallback(
        async (todo: Todo) => {
            setState((prev) => ({
                ...prev,
                isLoading: true,
                error: null,
            }));

            try {
                await todoService.update(todo.id, {
                    completed: !todo.completed,
                });
                await fetchTodos();
            } catch {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    error: "Failed to update",
                }));
            }
        },
        [fetchTodos]
    );

    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    return {
        ...state,
        sort: sortState,
        setSort,
        createTodo,
        setFilters,
        deleteTodo,
        toggleTodo,
        filters: filtersState,
        pagination: paginationParams,
        setPaginationParams,
    };
};

export default useTodos;
