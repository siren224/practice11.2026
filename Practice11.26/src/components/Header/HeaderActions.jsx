import AccountAction from "./AccountAction.jsx";
import BookingAction from "./BookingAction.jsx";
import Search from "./Search.jsx";

function HeaderActions() {
    return (
        <div className="flex 
            flex-col 
            md:flex-row 
            md:items-center 
            gap-3">
            <Search />

            <AccountAction />

            <BookingAction count={0}/>
        </div>
    );
}

export default HeaderActions;