import Brand from "../Header/Brand.jsx";
import { Link } from "react-router-dom";

const columns = [
    { id: 1, title: "Каталог", links: [
        { label: "Все товары", to: "/catalog" },
        { label: "Новинки", to: "/catalog" },
        { label: "Скидки", to: "/catalog"}, 
    ]},
    { id: 2, title: "Покупателям", links: [
        { label: "Корзина", to: "/booking" },
        { label: "Вход", to: "/login" },
        { label: "Регистрция", to: "/login" },
    ]},
    { id: 3, title: "Магазин", links: [
        { label: "Админ-панель", to: "/admin" },
        { label: "Упраавление товарами", to: "/admin/services" },
        { label: "Категории", to: "/admin/categories" },
    ]},
];

function Footer() {
    return (
        <footer className="border-t 
        mt-16
        border-gray-300">
            <div className="max-w-6xl 
                mx-auto 
                px-4 py-12 
                grid 
                grid-cols-2 
                md:grid-cols-4 
                gap-8">
                <div className="col-span-2 
                    md:col-span-1">
                    <div className="flex 
                        items-center 
                        gap-3">
                        <Brand name="Витрина" />
                    </div>
                    <p className="mt-4 
                    text-sm 
                    text-gray-500 
                    max-w-xs">
                        Учебный интернет-магазин: витрина, корзина и админ-панель с CRUD на React.
                    </p>
                </div>
                {columns.map((col) => (
                    <div key={col.id}>
                        <h4 className="text-xs 
                            uppercase 
                            tracking-widest 
                            text-gray-500 
                            mb-4">
                            {col.title}    
                        </h4>
                        <ul className="space-y-2">
                            {col.links.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-gray-600 
                                        hover:text-black 
                                        transition">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t">
                <div className="max-w-6xl 
                    mx-auto 
                    px-4 py-6 
                    flex 
                    flex-col 
                    sm:flex-row 
                    justify-between 
                    gap-2 
                    text-sm 
                    text-gray-500">
                    <span>
                        © 2026 Витрина. Учебный проект.
                    </span>
                    <span>
                        React · Tailwind CSS · React Router
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
