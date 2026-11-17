import Hero from "../Hero/Hero.jsx";
import PopularCategory from "../PopularItem/PopularCategory.jsx";
import PopularItems from "../PopularItem/PopularServices.jsx";
import Advantages from "../Advantages/Advantages.jsx";

function HomePage() {
    return (
        <div>
            <Hero />
            <PopularCategory />
            <PopularItems />
            <Advantages />
        </div>
    );
}

export default HomePage;