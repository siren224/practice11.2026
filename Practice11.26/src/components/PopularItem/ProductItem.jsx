import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

function ProductItem ( {image, name, price, id, category, inStock = true }) {
    return (
        <div key={id}
            className="group 
            shrink-0 
            w-64
            snap-start
            rounded-2xl 
            bg-white 
            shadow-sm 
            overflow-hidden
            w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]">
            <div className="aspect-square overflow-hidden">
                <img 
                    src={image} 
                    alt={name} 
                    className="w-full 
                    h-full 
                    object-cover
                    transition-transform  
                    duration-500 
                    group-hover:scale-107
                    cursor-pointer" />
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
                        <span className="font-bold">
                            {price.toLocaleString("ru-RU")} ₽
                        </span>
                        {inStock && (
                            <span className="flex 
                            items-center 
                            gap-1.5 
                            text-xs 
                            text-gray-600">
                                <span className="w-1.5 h-1.5 
                                rounded-full 
                                bg-brand" />
                                В наличии
                            </span>
                        )}
                    </div>

                    <div className="flex gap-2 mt-2">
                    <Link to={`/product/${id}`} className="flex-1 
                        rounded-lg 
                        border 
                        bg-white 
                        py-2 
                        text-sm 
                        cursor-pointer 
                        hover:bg-gray-100 
                        transition
                        text-center">
                        Подробнее
                    </Link>
                    <button className="flex-1 
                        rounded-lg 
                        bg-emerald-900
                        text-white 
                        py-2 
                        text-sm 
                        cursor-pointer 
                        flex 
                        items-center 
                        justify-center 
                        gap-1.5 
                        hover:opacity-90 
                        active:scale-95 
                        transition">
                        <ShoppingBag className="w-4 h-4" />
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductItem;