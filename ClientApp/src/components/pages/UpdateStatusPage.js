import UpdateStatus from "../UpdateStatus";
import { useNavigate } from "react-router-dom";

export default function UpdateStatusPage({ reload, disabled, setError }) {
    const navigate = useNavigate();

    const onSuccess = async () => {
        await reload();
        navigate("/");
    };

    return (
        <UpdateStatus
            onSuccess={onSuccess}
            disabled={disabled}
            setError={setError}
        />
    );
}