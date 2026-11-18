import { NavLink } from "react-router-dom";

function NavItem({ label, path, vertical = false, onClick }) {
    return (
        <NavLink
            to={path}
            end={path === "/"}
            onClick={onClick}
            className={({ isActive }) =>
                vertical ? `rounded-lg px-3 py-3 text-sm transition-colors
                    ${
                        isActive ? "bg-surface-2 text-ink" : "text-gray-600 hover:bg-surface-2"
                    }`
                    : `text-sm transition-colors 
                    ${
                        isActive ? "text-ink" : "text-gray-600 hover:text-ink"
                    }`
                }>
            {label}
        </NavLink>
    );
}

export default NavItem;