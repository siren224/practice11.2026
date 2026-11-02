import Header from "../Header/Header.jsx";

function Layout({ children }) {
    return (
        <div className="min-h-screen bg-white text-gray-900">
        <Header />

            <main>
                {children}
            </main>
        </div>
    );
}   

export default Layout;
