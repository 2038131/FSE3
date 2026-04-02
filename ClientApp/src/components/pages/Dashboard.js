import TodoList from "../TodoList";

export default function Dashboard({ todos, isLoading }) {
    if (isLoading) {
        return <p>Loading...</p>;
    }

    return <TodoList todos={todos} />;
}
