function ProductItem ( {image, name, price, id} ) {
    return (
        <div key={id}
                            className="group 
                            shrink-0 
                            w-64 
                            snap-start
                            rounded-2xl 
                            bg-white 
                            shadow-sm 
                            overflow-hidden">
                            <div className="aspect-square overflow-hidden">
                                <img 
                                src={image} 
                                alt={name} 
                                className="-full w
                                h-full 
                                object-cover
                                transition-transform  
                                duration-500 
                                group-hover:scale-107
                                cursor-pointer"
                                />
                            </div>
                            <h3 className="font-semibold 
                                mb-3">
                                {name}</h3>
                            <div className="p-4">
                                <span className="text-lg 
                                    font-bold">
                                    {price} $</span>
                                <button className="rounded-lg 
                                    bg-black 
                                    text-white 
                                    px-3 py-1.5 
                                    text-sm 
                                    cursor-pointer
                                    hover:bg-gray-700 
                                    active:scale-95 t
                                    ransition">
                                    Добавить в корзину
                                </button>
                            </div>
                        </div>
    );
}
export default ProductItem;