const category = [
  { id: 1, name: "Электроника" },
  { id: 2, name: "Одежда" },
  { id: 3, name: "Дом" },
  { id: 4, name: "Спорт" },
];

function PopularCategory() {
    return (
        <section className="max-w-7xl 
            mx-auto 
            px-4 py-10">
            <h2 className="text-2xl 
                font-bold 
                mb-6">
                Популярные категории</h2>
            <div className="grid 
                grid-cols-2 
                md:grid-cols-4 
                gap-4">
                {category.map((category) => (
                    <div key={category.id}
                    className="rounded-xl 
                    border p-4 
                    text-center 
                    hover:shadow-md 
                    transition">
                        {category.name}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default PopularCategory;