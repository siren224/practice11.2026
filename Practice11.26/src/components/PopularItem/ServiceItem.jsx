import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceItem({ image, name, price, id, category, available = true, className = "" }) {
    return (
        <div className={`group rounded-2xl bg-surface shadow-sm overflow-hidden ${className}`}>
            <div className="relative aspect-square overflow-hidden">
                <img 
                    src={image} 
                    alt={name} 
                    className={`h-full 
                        w-full 
                        object-cover 
                        transition-transform 
                        duration-500 
                        group-hover:scale-107 
                        ${!available ? "grayscale opacity-60" : ""
                    }`}
                />
                 {!available && (
                    <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-ink">
                        Нет свободных слотов
                    </span>
                 )}
            </div>
                <div className="p-4 
                    flex 
                    flex-col 
                    gap-2">
                    <span className="text-xs text-gray-500">
                        {category}
                    </span>
                    <h3 className="font-medium text-sm">
                        {name}
                    </h3>

                    <div className="flex 
                        items-center 
                        justify-between">
                        <span className={`font-bold ${!available ? "text-muted" : ""}`}>
                            {price.toLocaleString("ru-RU")} ₽
                        </span>

                        <span className="flex items-center gap-1.5 text-xs text-gray-600">
                            
                            <span className={`h-1.5 w-1.5 rounded-full ${available ? "bg-accent" : "bg-gray-300"}`} />
                                {available ? "Доступна запись" : "Нет свободных слотов"}
                        </span>
                    </div>

                    <div className="flex gap-2 mt-2">
                    <Link to={`/service/${id}`} className="flex-1 
                        rounded-lg 
                        border 
                        bg-surface 
                        py-2 
                        text-sm 
                        cursor-pointer 
                        hover:bg-surface-2 
                        transition
                        text-center">
                        Подробнее
                    </Link>
                    <button 
                        disabled={!available}
                        className="flex 
                            flex-1 
                            items-center 
                            justify-center 
                            gap-1.5 
                            rounded-lg 
                            bg-primary
                            py-2 
                            text-sm 
                            text-white 
                            cursor-pointer 
                            transition
                            hover:opacity-90 
                            active:scale-95
                            disabled:cursor-not-allowed 
                            disabled:bg-surface-2 
                            disabled:text-gray-500 
                            disabled:hover:opacity-100 
                            disabled:active:scale-100">
                            <ShoppingBag className="w-4 h-4" />
                            {available ? "Записаться" : "Недоступно"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ServiceItem;