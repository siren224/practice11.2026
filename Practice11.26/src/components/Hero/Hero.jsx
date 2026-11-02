import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";

function Hero() {
    return (
        <section className="bg-white">
            <div className="mx-auto 
                grid max-w-6xl 
                grid-cols-1
                items-center 
                gap-12 
                px-6 py-16 
                lg:grid-cols-2 
                lg:py-20">
                <HeroContent 
                    label="Новая коллекция - 2026"
                    title="Вещи, которые служат долго"
                    description="одежда и аксессуары, которые не теряют актуальности и служат долго"
                />

                <HeroMedia
                    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuznyJMeGfWMj8_Xv0jFmsck7JJKiMJwU-ClGNv8yR7A&s=10"
                    productCount={9}
                />
            </div>
        </section>
    );
}

export default Hero;