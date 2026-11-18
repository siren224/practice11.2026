import ServiceCounter from "./ServiceCounter.jsx";

function HeroMedia({ 
    image,
    serviceCount
}) {
    return (
        <div className="relative">
           <img 
            src={image}
            alt="MidNight Club"
            className="w-full h-[200px] sm:h-[380px] rounded-2xl object-contain mix-blend-multiply dark:invert dark:mix-blend-screen"
        />

            <ServiceCounter
                count={serviceCount}
            />
        </div>
    );
}  
export default HeroMedia;