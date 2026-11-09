import ProductItem from "./ProductItem";
import {useRef} from "react";

const products = [
  { id: 1, name: "Ботинки", price: 50, category: "Спорт", image: "https://img.joomcdn.net/60c159dbc7b5a14dffa4d6720351d246ddf864cd_original.jpeg" },
  { id: 2, name: "Мышь Игровая блади", category: "Спорт", price: 20, image: "https://images.prom.ua/3295692793_w640_h640_igrovaya-mysh-bloody.jpg" },
  { id: 3, name: "Мышь", price: 5, category: "Спорт", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfrn4AqTssCQA5PWpWek7uoPF7G4uf27wP4OqWM1Vbg&s=10" },
  { id: 4, name: "Вертолет", price: 4500, category: "Спорт", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDN3ZEPhcgc0uh1qn9HRwYbjLGueXi7ZLeGQJp0KQE1g&s=10" },
  { id: 5, name: "Банная Печь", price: 499, category: "Спорт", image: "https://ir.ozone.ru/s3/multimedia-1-3/c400/15052481427.jpg"},
  { id: 6, name: "Ботинки", price: 50, category: "Спорт", image: "https://img.joomcdn.net/60c159dbc7b5a14dffa4d6720351d246ddf864cd_original.jpeg" },
  { id: 7, name: "Мышь Игровая блади", category: "Спорт", price: 20, image: "https://images.prom.ua/3295692793_w640_h640_igrovaya-mysh-bloody.jpg" },
  { id: 8, name: "Мышь", price: 5, category: "Спорт", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfrn4AqTssCQA5PWpWek7uoPF7G4uf27wP4OqWM1Vbg&s=10" },
  { id: 9, name: "Вертолет", price: 4500, category: "Спорт", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDN3ZEPhcgc0uh1qn9HRwYbjLGueXi7ZLeGQJp0KQE1g&s=10" },
  { id: 10, name: "Банная Печь", price: 499, category: "Спорт", image: "https://ir.ozone.ru/s3/multimedia-1-3/c400/15052481427.jpg"}
];

function PopularItems() {
    const listRef = useRef(null);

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
            <h1 className="text-2xl 
                font-bold 
                text-center
                mb-6">
                Популярные товары
            </h1>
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
                    bg-white
                    shadow-md 
                    border
                    border-gray-400
                    hidden sm:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-gray-300
                    hover:border-gray-200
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
                        {products.map((product) => (

                        <ProductItem 
                        name = {product.name}
                        key = {product.id}
                        id = {product.id}
                        image = {product.image}
                        price = {product.price}
                        alt = {product.name}
                        category={product.category}
                        />
                            
                        
                    ))} 
                    
                </div>
                <button onClick={()=> scroll(1)} 
                    className="absolute 
                    rounded-xl
                    inset-y-0 
                    right-3.5 
                    z-10 w-12 
                    bg-white
                    shadow-md 
                    border
                    border-gray-400
                    hidden sm:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-gray-300
                    hover:border-gray-200
                    active:scale-95">
                        →
                </button>
            </div>
        </section>      
    );
}

export default PopularItems;