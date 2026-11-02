import AccountAction from "./AccountAction.jsx";
import CartAction from "./CartAction.jsx";
import Search from "./Search.jsx";

function HeaderActions() {
    return (
        <div className="flex items-center gap-4">
            <Search />

            <AccountAction />

            <CartAction count={0}/>
        </div>
    );
}

export default HeaderActions;