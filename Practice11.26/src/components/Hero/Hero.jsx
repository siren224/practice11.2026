import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";
import heroImage from "../../assets/MidNight.png"

function Hero() {
    return (
        <section className="bg-page">
            <div className="mx-auto 
                grid max-w-6xl 
                grid-cols-1
                items-center 
                gap-8 lg:gap-12 
                px-4 py-10 sm:px-6 sm:py-16 
                lg:grid-cols-2 
                lg:py-20">
                <HeroContent 
                    label="JDM AUTOMOTIVE PERFORMANCE & SERVICE"
                    title="PERFORMANCE IS AN ART"
                    description="EST. 1999 · JAPANESE AUTOMOTIVE CULTURE"
                />

                <HeroMedia
                    image={heroImage}
                    serviceCount={12}
                />
            </div>
        </section>
    );
}

export default Hero;