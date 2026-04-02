export function validateTodo(form) {
    const errors = {};

    if (!form.taskName.trim()) {
        errors.taskName = "Task Name is required";
    } else if (form.taskName.length > 100) {
        errors.taskName = "Task Name must be ≤ 100 characters";
    }

    if (!form.description.trim()) {
        errors.description = "Description is required";
    }

    if (!form.startDate) {
        errors.startDate = "Start Date is required";
    }

    if (!form.endDate) {
        errors.endDate = "End Date is required";
    }

    if (form.startDate && form.endDate) {
        if (new Date(form.endDate) <= new Date(form.startDate)) {
            errors.endDate = "End Date must be greater than Start Date";
        }
    }

    if (!form.totalEffort || form.totalEffort <= 0) {
        errors.totalEffort = "Total Effort must be greater than 0";
    }

    return errors;
}