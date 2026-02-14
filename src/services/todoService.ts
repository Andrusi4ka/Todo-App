import type {
    CreateTodoDto,
    getAllTodosParams,
    Pagination,
    Todo,
    TodoFilterValues,
    TodoSort,
} from "../types/todo";

const BASE_URL =
    "https://6977dce45b9c0aed1e878d68.mockapi.io/todos";

class TodoService {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    private buildQueryParams(
        filters: TodoFilterValues,
        pagination: Pagination,
        sort: TodoSort
    ): URLSearchParams {
        const params = new URLSearchParams();

        if (filters.search) {
            params.append("title", filters.search);
        }

        if (filters.completed !== "all") {
            params.append(
                "completed",
                String(filters.completed === "completed")
            );
        }

        if (filters.priority !== "all") {
            params.append("priority", filters.priority);
        }

        params.append("page", String(pagination.page));
        params.append("limit", String(pagination.limit));

        params.append("sortBy", sort.field);
        params.append("order", sort.order);

        return params;
    }

    async getAll(params: getAllTodosParams): Promise<{
        data: Todo[];
        total: number;
    }> {
        const param = this.buildQueryParams(
            params.filters,
            params.pagination,
            params.sort
        );

        const url = `${this.baseUrl}?${param.toString()}`;
        const res = await fetch(url);

        if (!res.ok) {
            throw new Error("Failed to fetch todos");
        }

        const data = await res.json();

        // Отримуємо загальну кількість (для MockAPI)
        const totalRes = await fetch(`${this.baseUrl}?limit=1000`);

        if (!totalRes.ok) {
            throw new Error("Failed to fetch total");
        }

        const totalData = await totalRes.json();

        return {
            data,
            total: totalData.length,
        };
    }

    async create(todo: CreateTodoDto): Promise<Todo> {
        const res = await fetch(this.baseUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(todo),
        });

        if (!res.ok) {
            throw new Error("Failed to create todo");
        }

        return await res.json();
    }

    async delete(id: string): Promise<void> {
        const res = await fetch(`${this.baseUrl}/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) {
            throw new Error("Failed to delete todo");
        }
    }

    async update(
        id: string,
        data: Partial<Todo>
    ): Promise<Todo> {
        const res = await fetch(`${this.baseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            throw new Error("Failed to update todo");
        }

        return await res.json();
    }
}

export const todoService = new TodoService(BASE_URL);
