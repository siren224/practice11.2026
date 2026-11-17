import ProductCounter from "./ProductCounter.jsx";

function HeroMedia({ 
    image,
    productCount
}) {
    return (
        <div className="relative">
           <img 
  src={image}
  alt="MidNight Club"
  className="w-full h-[380px] rounded-2xl object-contain"
/>

            <ProductCounter
                count={productCount}
            />
        </div>
    );
}  
export default HeroMedia;