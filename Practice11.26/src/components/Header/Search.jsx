import { Search as SearchIcon } from "lucide-react";

function Search () {
    return (
        <div className="relative 
            w-full 
            md:w-60
            ml-5">
            <SearchIcon className="absolute 
                left-3 
                top-1/2 
                h-4 w-4 
                -translate-y-1/2 
                text-muted" />
                <input
                    type="search"
                    placeholder="Поиск услуг"
                    className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-4 text-sm text-ink outline-none placeholder:text-muted focus:border-line"
                />
        </div>
    );
}

export default Search;
