import { useState } from "react";
import { updateStatus } from "../api/todoApi";

export default function UpdateStatus({ onSuccess }) {
    const [taskName, setTaskName] = useState("");
    const [status, setStatus] = useState("COMPLETED");

    const submit = async () => {
        await updateStatus(status, {
            taskName,
            taskStatus: status,
        });
        setTaskName("");
        onSuccess();
    };

    return (
        <div className="card">
            <h3>Update Status</h3>
            <input placeholder="Task Name" value={taskName} onChange={(e) => setTaskName(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="PENDING">PENDING</option>
                <option value="COMPLETED">COMPLETED</option>
            </select>
            <button onClick={submit}>Update</button>
        </div>
    );
}