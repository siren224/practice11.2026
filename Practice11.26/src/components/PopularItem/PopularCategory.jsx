import ServiceCategory from "./ServiceCategory";
import { Link } from "react-router-dom";

const category = [
  { id: 1, name: "Электроника", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwrGEwzGTuZrT45NyJeHWQi--dCROG5F6v4ekd0jVmYQ&s=10" },
  { id: 2, name: "Одежда", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQza-B-WUeSqf28pnLvQiCPJu9noC1ygx6Wt8cPh8HWHg&s=10" },
  { id: 3, name: "Дом", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqUc0deggZFJH_I-VI5s69l1HYYPUY_Dz3iy4EKfB-Sg&s=10" },
  { id: 4, name: "Спорт", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5YF1uDfSpa2WKItTzcp3rqDJ9zbdzTCv6h0-P_CKhfQ&s=10" },
];

function PopularCategory() {
    return (
        <section className="max-w-6xl
            mx-auto 
            px-4 py-10">
            <div className="flex 
                items-end 
                justify-between 
                mb-6">
                <div>
                    <p className="text-xs 
                        uppercase 
                        tracking-widest 
                        text-gray-500">
                        категории
                    </p>
                    <h2 className="text-4xl
                        font-heading">
                        Популярные категории
                    </h2>
                </div>
                <Link to="/catalog" className="text-sm 
                    text-gray-500 
                    hover:text-black">
                    Весь каталог
                </Link>
            </div>
            <div className="grid 
                grid-cols-2 
                md:grid-cols-4 
                gap-4">
                {category.map((category) => (
                    <ServiceCategory 
                        key = {category.id}
                        name = {category.name}
                        image = {category.image}
                    />
                    
                ))}
            </div>
        </section>
    );
}

export default PopularCategory;