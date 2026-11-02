import Header from "../Header/Header.jsx";

function Layout({ children }) {
    return (
        <>
        <Header />

            <main>
                {children}
            </main>
        </>
    );
}   

export default Layout;
