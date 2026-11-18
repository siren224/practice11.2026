import Brand from "../Header/Brand.jsx";
import { Link } from "react-router-dom";

const columns = [
    { id: 1, title: "Услуги", links: [
        { label: "Двигатель и тюнинг", to: "/catalog" },
        { label: "Электроника и диагностика", to: "/catalog" },
        { label: "Экстерьер и дизайн", to: "/catalog"}, 
    ]},
    { id: 2, title: "Клиентам", links: [
        { label: "Запись", to: "/booking" },
        { label: "Вход", to: "/login" },
        { label: "Регистрция", to: "/login" },
    ]},
    { id: 3, title: "Сервис", links: [
        { label: "Админ-панель", to: "/admin" },
        { label: "Упраавление товарами", to: "/admin/services" },
        { label: "Категории", to: "/admin/categories" },
    ]},
];

function Footer() {
    return (
        <footer className="border-t 
        mt-16
        border-line">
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
                        <Brand name="MidNight Club" />
                    </div>
                    <p className="mt-4 
                    text-sm 
                    text-muted 
                    max-w-xs">
                        MidNight Club, автосервис для легковых автомобилей.
                    </p>
                </div>
                {columns.map((col) => (
                    <div key={col.id}>
                        <h4 className="text-xs 
                            uppercase 
                            tracking-widest 
                            text-muted 
                            mb-4">
                            {col.title}    
                        </h4>
                        <ul className="space-y-2">
                            {col.links.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-muted 
                                        hover:text-ink 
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
                    text-muted">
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
