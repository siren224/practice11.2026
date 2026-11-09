import { Search as SearchIcon } from "lucide-react";

function Search () {
    return (
        <div className="relative 
            w-full 
            md:w-60">
            <SearchIcon className="absolute 
                left-3 
                top-1/2 
                h-4 w-4 
                -translate-y-1/2 
                text-gray-400" />
                <input
                    type="search"
                    placeholder="Поиск товаров"
                    className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-gray-400"
                />
        </div>
    );
}

export default Search;
