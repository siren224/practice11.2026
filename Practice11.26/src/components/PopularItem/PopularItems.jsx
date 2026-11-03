const products = [
  { id: 1, name: "Ботинки", price: 50, image: "https://img.joomcdn.net/60c159dbc7b5a14dffa4d6720351d246ddf864cd_original.jpeg" },
  { id: 2, name: "Мышь Игровая блади", price: 20, image: "https://images.prom.ua/3295692793_w640_h640_igrovaya-mysh-bloody.jpg" },
  { id: 3, name: "Мышь", price: 5, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfrn4AqTssCQA5PWpWek7uoPF7G4uf27wP4OqWM1Vbg&s=10" },
  { id: 4, name: "Вертолет", price: 45000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDN3ZEPhcgc0uh1qn9HRwYbjLGueXi7ZLeGQJp0KQE1g&s=10" },
];

function PopularItems() {
    return (
        <section>
            <h1 className="text-2xl 
                font-bold 
                text-center
                mb-6">
                Популярные товары</h1>
            <div className="grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-4 
            gap-6">
                {products.map((product) => (
                    <div key={product.id}
                        className="rounded-2xl 
                        bg-white 
                        shadow-sm 
                        overflow-hidden">
                        <div className="aspect-square">
                            <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full 
                            h-full 
                            object-cover"
                            />
                        </div>
                        <h3 className="font-semibold 
                            mb-3">
                            {product.name}</h3>
                        <div className="p-4">
                            <span className="text-lg 
                                font-bold">
                                {product.price} $</span>
                            <button className="rounded-lg 
                                bg-black 
                                text-white 
                                px-3 py-1.5 
                                text-sm 
                                hover:bg-gray-800">
                                Добавить в корзину
                            </button>
                        </div>
                    </div>
                ))} 
            </div>
        </section>      
    );
}

export default PopularItems;