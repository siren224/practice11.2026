import Navigation from "./Navigation.jsx";
import HeaderActions from "./HeaderActions.jsx";
import Brand from "./Brand.jsx";

function Header() {
    return (
        <header>
            <Brand name="Витрина" />

            <Navigation />

            <HeaderActions />
        </header>
    );
}

export default Header;