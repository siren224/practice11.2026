import { NavLink } from "react-router-dom";

function NavItem({ label, path }) {
    return (
        <NavLink to={path} 
            className="text-sm 
            text-gray-600 
            transition-colors 
            hover:text-gray-950">
            {label}
        </NavLink>
    );
}

export default NavItem;