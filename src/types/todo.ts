export type Priorities = 'low' | 'medium' | 'high'

export interface Todo {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    priority: Priorities;
    createdAt: string;
}
export type CreateTodoDto = Omit<Todo, "id" | "createdAt">;

export interface TodoFilterValues {
    search: string;
    completed: "all" | "completed" | "active";
    priority: "all" | "low" | "medium" | "high";
}

export interface TodoSort {
    field: "createdAt" | "title" | "priority";
    order: "desc" | "asc";
}

export interface Pagination {
    page: number;
    limit: number;
}

export interface UseTodosState {
    todos: Todo[];
    isLoading: boolean;
    error: string | null;
    pagination: Pagination;
}

export interface TodoFiltersProps {
    sort: TodoSort;
    setSort: (newSort: TodoSort) => void;
    setFilters: (filters: Partial<TodoFilterValues>) => void;
    filters: TodoFilterValues;
    pagination: Pagination;
    setPaginationParams: React.Dispatch<React.SetStateAction<Pagination>>;
}

export interface TodoFormProps {
    createTodo: (todo: CreateTodoDto) => Promise<void>;
}

export interface getAllTodosParams {
    filters: TodoFilterValues;
    pagination: Pagination;
    sort: TodoSort;
}