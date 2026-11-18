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
            className="w-full h-[380px] rounded-2xl object-contain"
        />

            <ServiceCounter
                count={serviceCount}
            />
        </div>
    );
}  
export default HeroMedia;