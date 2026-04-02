import { useState } from "react";
import { addTodo } from "../api/todoApi";
import { validateTodo } from "../utils/todoValidation";

export default function AddTodo({ onSuccess, disabled, setError }) {
    const [form, setForm] = useState({
        taskName: "",
        description: "",
        startDate: "",
        endDate: "",
        totalEffort: "",
        status: "PENDING",
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" }); // clear field error
    };

    const submit = async (e) => {
        e.preventDefault();

        const validationErrors = validateTodo(form);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return; // 🚫 DO NOT call API
        }

        setIsSubmitting(true);
        setError("");

        try {
            await addTodo({ ...form, totalEffort: Number(form.totalEffort) });
            onSuccess();
            setForm({
                taskName: "",
                description: "",
                startDate: "",
                endDate: "",
                totalEffort: "",
                status: "PENDING",
            });
        } catch (err) {
            setError(err.toString());
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card">
            <h3>Add Todo</h3>

            <form onSubmit={submit} noValidate>
                <input
                    name="taskName"
                    placeholder="Task Name"
                    value={form.taskName}
                    onChange={handleChange}
                    disabled={disabled || isSubmitting}
                />
                {errors.taskName && <span className="field-error">{errors.taskName}</span>}

                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    disabled={disabled || isSubmitting}
                />
                {errors.description && <span className="field-error">{errors.description}</span>}

                <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    disabled={disabled || isSubmitting}
                />
                {errors.startDate && <span className="field-error">{errors.startDate}</span>}

                <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    disabled={disabled || isSubmitting}
                />
                {errors.endDate && <span className="field-error">{errors.endDate}</span>}

                <input
                    type="number"
                    name="totalEffort"
                    placeholder="Total Effort"
                    value={form.totalEffort}
                    onChange={handleChange}
                    disabled={disabled || isSubmitting}
                />
                {errors.totalEffort && (
                    <span className="field-error">{errors.totalEffort}</span>
                )}

                <button type="submit" disabled={disabled || isSubmitting}>
                    {isSubmitting ? "Adding..." : "Add Todo"}
                </button>
            </form>
        </div>
    );
}