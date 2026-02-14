# Todo App (React + TypeScript)

![Todo Screen](public/todo_screen.png)

## Технології

-   React
-   TypeScript
-   CSS Modules
-   MockAPI (REST API)
-   FontAwesome

## Архітектура

    src/
     ├── components/
     │    ├── TodoForm/TodoForm.tsx
     │    ├── TodoFilters/TodoFilters.tsx
     │    ├── TodoList/TodoList.tsx
     │    └── TodoPagination/TodoPagination.tsx
     │
     ├── hooks/
     │    └── useTodos.ts
     │
     ├── services/
     │    └── todoService.ts
     │
     ├── types/
     │    └── todo.ts
     │
     ├── constants.ts
     ├── App.tsx
     └── App.module.css

## Основна логіка

### useTodos (Custom Hook)

Центральна бізнес‑логіка: - завантаження даних - фільтрація -
сортування - пагінація - створення / видалення / оновлення

### todoService

Робота з API: - getAll - create - delete - update

## Реалізований функціонал

-   Створення завдання з валідацією
-   Фільтрація по статусу та пріоритету
-   Пошук по назві
-   Сортування (ASC / DESC)
-   Пагінація
-   CSS Modules для ізоляції стилів

## UX

-   Автоматичне скидання сторінки при зміні фільтрів
-   Disabled‑стани кнопок
-   Повідомлення "Завдань не знайдено"

## Архітектурні принципи

-   Розділення UI і логіки
-   Повна типізація
-   Компонентна структура
-   Локальний state без глобальних бібліотек
