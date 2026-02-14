import type { TodoFilterValues, TodoSort, Priorities } from "./types/todo";

export const PRIORITY_LIST: {
    value: Priorities;
    label: string;
}[] = [
        { value: "low", label: "Може почекати" },
        { value: "medium", label: "Звичайне" },
        { value: "high", label: "Термінове" },
    ];

export const FILTERS_BUTTONS: {
    value: TodoFilterValues["priority"];
    label: string;
}[] = [
        { value: "all", label: "Всі" },
        { value: "high", label: "Термінові" },
        { value: "medium", label: "Звичайні" },
        { value: "low", label: "Можуть почекати" },
    ];

export const SORTED_BUTTONS: {
    value: TodoSort["field"];
    label: string;
}[] = [
        { value: "createdAt", label: "Дата" },
        { value: "title", label: "Назва" },
        { value: "priority", label: "Пріоритет" },
    ];

export const STATUS_BUTTONS: {
    value: TodoFilterValues["completed"];
    label: string;
}[] = [
        { value: "all", label: "Всі" },
        { value: "completed", label: "Виконано" },
        { value: "active", label: "Активні" },
    ];

export const DEFAULT_PAGINATION = {
    page: 1,
    limit: 5,
};

export const DEFAULT_FILTERS: TodoFilterValues = {
    search: "",
    completed: "all",
    priority: "all",
};

export const DEFAULT_SORT: TodoSort = {
    field: "createdAt",
    order: "desc",
};