import { Link } from "react-router-dom";

function BookingAction({ count }) {
    return (
        <Link to="/booking">
            <button type="button" className="rounded-lg 
                border border-line 
                bg-surface
                px-4 py-2
                text-sm 
                text-ink 
                transition-colors 
                hover:bg-surface-2">
                Запись
            </button>
        </Link>
    );
}

export default BookingAction;