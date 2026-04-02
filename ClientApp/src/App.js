import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { getAllTodos } from "./api/todoApi";
import NavBar from "./components/NavBar";
import ErrorBanner from "./components/ErrorBanner";
import Dashboard from "./components/pages/Dashboard";
import AddTodoPage from "./components/pages/AddTodoPage";
import UpdateStatusPage from "./components/pages/UpdateStatusPage";
import "./App.css";

export default function App() {
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const loadTodos = async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getAllTodos();
            setTodos(data);
        } catch {
            setError("Failed to load todos");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadTodos();
    }, []);

    return (
        <div className="container">
            <NavBar />
            <ErrorBanner message={error} />

            <Routes>
                <Route
                    path="/"
                    element={<Dashboard todos={todos} isLoading={isLoading} />}
                />

                <Route
                    path="/add"
                    element={
                        <AddTodoPage
                            reload={loadTodos}
                            disabled={isLoading}
                            setError={setError}
                        />
                    }
                />

                <Route
                    path="/update"
                    element={
                        <UpdateStatusPage
                            reload={loadTodos}
                            disabled={isLoading}
                            setError={setError}
                        />
                    }
                />
            </Routes>
        </div>
    );
}