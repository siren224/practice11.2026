import { Link } from "react-router-dom";

function HeroActions() {
    return (
        <div className="mt-8 flex items-center gap-3">
            <Link to="/catalog">
                <button type="button" className="rounded-lg
                    bg-brand
                    px-6 py-3 
                    text-sm 
                    font-medium
                    text-white 
                    transition-colors 
                    hover:bg-brand/85
                    cursor-pointer">
                    Перейти к товарам 
                </button>
            </Link>

            <Link to="/admin">
                <button type="button" className="rounded-lg 
                    border 
                    border-gray-200 
                    bg-white 
                    px-6 py-3 
                    text-sm 
                    font-medium 
                    text-gray-800 
                    transition-colors
                    cursor-pointer
                    hover:bg-gray-150
                    hover:border-gray-350">
                    Админ-панель
                </button>
            </Link>
        </div>
    );
}

export default HeroActions;