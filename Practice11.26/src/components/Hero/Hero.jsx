import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";

function Hero() {
    return (
        <section>
            <HeroContent 
            label="Новая коллекция - 2026"
            title="Вещи, которые служат долго"
            description="одежда и аксессуары, которые не теряют актуальности и служат долго"
            />

            <HeroMedia
                image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuznyJMeGfWMj8_Xv0jFmsck7JJKiMJwU-ClGNv8yR7A&s=10"
                productCount={9}
            />
        </section>
    );
}

export default Hero;