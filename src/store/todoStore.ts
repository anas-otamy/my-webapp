import { create } from 'zustand'

export interface Todo {
    id: number;
    title: string;
    description: string;
    completed: boolean;
}

interface TodoStore {
    todos: Todo[];
    addTodo: (title: string, description: string) => void;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
    updateTodo: (id: number, title: string, description: string) => void;
    getTodoById: (id: number) => Todo | undefined;
}

export const useTodoStore = create<TodoStore>((set, get) => ({
    todos: [],

    addTodo: (title: string, description: string) => {
        set((state) => ({
            todos: [...state.todos, { id: state.todos.length + 1, title, description, completed: false }],
        }));
    },
    toggleTodo: (id) => {
        set((state) => ({
            todos: state.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo),
        }));
    },
    deleteTodo: (id: number) => {
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
        }));
    },
    updateTodo: (id: number, title: string, description: string) => {
        set((state) => ({
            todos: state.todos.map((todo) => todo.id === id ? { ...todo, title, description } : todo),
        }));
    },
    getTodoById: (id: number) => get().todos.find((todo: Todo) => todo.id === id) as Todo || undefined,
}));