import { Link } from "react-router-dom";

function Brand({ name }) {
    return (
        <Link to="/" className="flex 
            items-center 
            gap-3">
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 
                    items-center 
                    justify-center 
                    rounded-lg 
                    bg-brand
                    text-sm 
                    font-semibold 
                    text-white">
                    M
                </div>

                <span className="text-sm 
                    font-semibold 
                    uppercase 
                    tracking-[0.2em] 
                    text-gray-900">
                    {name}
                </span>
            </div>
        </Link>
    );
}

export default Brand;