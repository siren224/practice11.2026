import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";

function Hero() {
    return (
        <section>
            <HeroContent 
            label="Новая коллекция - 2026"
            title="Вещи, которые служат долго"
            description="бубубу-бебебе"
            />

            <HeroMedia
                image="/images/hero-image.jpg"
                productCount={9}
            />
        </section>
    );
}

export default Hero;