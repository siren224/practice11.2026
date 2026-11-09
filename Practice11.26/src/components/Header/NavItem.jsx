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
                        isActive ? "bg-stone-100 text-gray-950" : "text-gray-600 hover:bg-stone-50"
                    }`
                    : `text-sm transition-colors 
                    ${
                        isActive ? "text-gray-950" : "text-gray-600 hover:text-gray-950"
                    }`
            }
        >
            {label}
        </NavLink>
    );
}

export default NavItem;