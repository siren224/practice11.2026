import ServiceCategory from "./ServiceCategory.jsx";
import { Link } from "react-router-dom";

const category = [
  {
    id: 1,
    name: "Двигатель и тюнинг",
    category: "Двигатель",
    image:
      "https://i.pinimg.com/736x/a0/a0/9f/a0a09fc697d16c94fac49234dcc11158.jpg",
  },
  {
    id: 2,
    name: "Колёса и шины",
    category: "Колёса",
    image:
      "https://i.pinimg.com/736x/cb/fd/f1/cbfdf1d58b93afc81bfc38bbef3877b3.jpg",
  },
  {
    id: 3,
    name: "Электроника и диагностика",
    category: "Электроника",
    image:
      "https://i.pinimg.com/736x/da/0c/ba/da0cbaed77d7d0949481aa4134401d2a.jpg",
  },
  {
    id: 4,
    name: "Экстерьер и дизайн",
    category: "Экстерьер",
    image:
      "https://i.pinimg.com/736x/e7/49/40/e749403fd30be7f8c72f19e53196489a.jpg",
  },
];

function PopularCategory() {
  return (
    <section
      className="max-w-6xl
            mx-auto 
            px-4 py-10"
    >
      <div
        className="flex 
                items-end 
                justify-between 
                mb-6"
      >
        <div>
          <p
            className="text-xs 
                        uppercase 
                        tracking-widest 
                        text-muted"
          >
            Услуги
          </p>
          <h2
            className="text-4xl
                        font-heading"
          >
            Популярные Категории
          </h2>
        </div>
        <Link
          to="/catalog"
          className="text-sm 
                    text-muted 
                    hover:text-ink"
        >
          Все услуги
        </Link>
      </div>
      <div
        className="grid 
                grid-cols-2 
                md:grid-cols-4 
                gap-4"
      >
        {category.map((category) => (
          <ServiceCategory
            key={category.id}
            name={category.name}
            image={category.image}
            to={`/catalog?category=${encodeURIComponent(category.category)}`}
          />
        ))}
      </div>
    </section>
  );
}

export default PopularCategory;
