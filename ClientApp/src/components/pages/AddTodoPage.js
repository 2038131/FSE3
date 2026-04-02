import AddTodo from "../AddTodo";
import { useNavigate } from "react-router-dom";

export default function AddTodoPage({ reload, disabled, setError }) {
    const navigate = useNavigate();

    const onSuccess = async () => {
        await reload();
        navigate("/");
    };

    return (
        <AddTodo
            onSuccess={onSuccess}
            disabled={disabled}
            setError={setError}
        />
    );
}
