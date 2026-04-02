import { NavLink } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="navbar">
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/add">Add Todo</NavLink>
            <NavLink to="/update">Update Status</NavLink>
        </nav>
    );
}