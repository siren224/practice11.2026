import Hero from "../Hero/Hero.jsx";
import PopularCategory from "../PopularItem/PopularCategory.jsx";
import PopularItems from "../PopularItem/PopularItems.jsx";

function HomePage() {
    return (
        <div>
            <Hero />
            <PopularCategory />
            <PopularItems />
        </div>
    );
}  

export default HomePage;