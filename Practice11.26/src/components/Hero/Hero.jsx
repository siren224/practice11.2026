import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";

function Hero() {
    return (
        <section className="bg-surface">
            <div className="mx-auto 
                grid max-w-6xl 
                grid-cols-1
                items-center 
                gap-12 
                px-6 py-16 
                lg:grid-cols-2 
                lg:py-20">
                <HeroContent 
                    label="JDM AUTOMOTIVE PERFORMANCE & SERVICE"
                    title="PERFORMANCE IS AN ART"
                    description="EST. 1999 · JAPANESE AUTOMOTIVE CULTURE"
                />

                <HeroMedia
                    image="src\assets\MidNight.png  "
                    serviceCount={9}
                />
            </div>
        </section>
    );
}

export default Hero;