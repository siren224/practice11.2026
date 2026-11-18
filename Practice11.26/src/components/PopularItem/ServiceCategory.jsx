function ServiceCategory ( {id, image, name}) {
    return (
        <div key={id}
                        className="group
                        rounded-xl
                        border
                        bg-surface 
                        overflow-hidden
                        cursor-pointer 
                        hover:shadow-md 
                        transition">
                        <div className="aspect-[4/3] overflow-hidden">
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
                            <div className="flex 
                                items-center
                                justify-between
                                px-4 py-3
                                text-sm">
                                <span>{name}</span>
                                <span>→</span>
                            </div>
                    </div>
    );
}

export default ServiceCategory;