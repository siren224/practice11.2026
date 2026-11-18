import ServiceItem from "./ServiceItem.jsx";
import {useRef} from "react";
import { useServices } from "../../hooks/useServices.js";


function PopulaServices() {
    const listRef = useRef(null);

    const { services, loading, error } = useServices();

    if (loading) return <p className="py-20 text-center text-gray-500">Загрузка...</p>;
    if (error) return <p className="py-20 text-center text-red-600">Ошибка: {error}</p>;

    const scroll = (direction) => {
        const el = listRef.current;
        const maxScroll = el.scrollWidth - el.clientWidth;

        if (direction === 1 && el.scrollLeft >= maxScroll - 5) {
            el.scrollTo({left: 0, behavior: "smooth"});
        } else if (direction === -1 && el.scrollLeft <= 5) {
            el.scrollTo({ left: maxScroll, behavior: "smooth"});
        } else {
            const step = el.firstElementChild.offsetWidth + 24;
            el.scrollBy({ left: direction * step, behavior: "smooth" });
        }
    };
    return (
        <section>
            <h2 className="text-3xl 
                font-heading
                text-center
                mb-6">
                Популярные товары
            </h2>
            <div className="relative 
                max-w-6xl
                mx-auto
                px-4">
                <button onClick={()=> scroll(-1)} 
                    className="absolute 
                    rounded-xl
                    inset-y-0 
                    left-3.5 
                    z-10 w-12 
                    bg-surface
                    shadow-md 
                    border
                    border-line
                    hidden md:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-surface-2
                    hover:border-line
                    active:scale-95">
                    ←
                </button>
                <div ref={listRef} className="flex 
                    gap-6 
                    overflow-x-auto 
                    snap-x 
                    snap-proximity 
                    py-2
                    max-w-5xl
                    mx-auto">
                        {services.map((service) => (

                        <ServiceItem 
                        name = {service.name}
                        key = {service.id}
                        id = {service.id}
                        image = {service.image}
                        price = {service.price}
                        category={service.category}
                        available ={service.available}
                        className="shrink-0 snap-start w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                        />
                            
                        
                    ))} 
                    
                </div>
                <button onClick={()=> scroll(1)} 
                    className="absolute 
                    rounded-xl
                    inset-y-0 
                    right-3.5 
                    z-10 w-12 
                    bg-surface
                    shadow-md 
                    border
                    border-line
                    hidden md:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-surface-2
                    hover:border-line
                    active:scale-95">
                        →
                </button>
            </div>
        </section>      
    );
}

export default PopulaServices;