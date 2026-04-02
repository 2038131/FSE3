export default function TodoList({ todos }) {
    return (
        <div className="card">
            <h3>Todo List</h3>
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Status</th>
                        <th>Effort</th>
                        <th>End Date</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map(t => (
                        <tr key={t.id}>
                            <td>{t.taskName}</td>
                            <td>{t.status}</td>
                            <td>{t.totalEffort}</td>
                            <td>{new Date(t.endDate).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}