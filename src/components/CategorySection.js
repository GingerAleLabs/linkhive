import { useState } from "react";

import { useDispatch} from "react-redux";

import LinkCard from "./LinkCard"


export default function CategorySection({ category, links }) {
    const [showAll, setShowAll] = useState(false);
    const previewCount = 3; // show 3 cards initially

    const dispatch = useDispatch();

    if (links === undefined) links = [];
    const displayedLinks = showAll ? links : links.slice(0, previewCount);    

    return (
        <div className="py-20 px-6">
            <h2 className="font-handwriting text-3xl md:text-6xl mb-16">{category}</h2>

            <div className="p-2 flex flex-wrap gap-4 justify-center">
                {displayedLinks.map((link) => (
                    <LinkCard key={link.id} link={link} category={category} isOnlyChild={links.length==1}/>
                ))}
            </div>

            {links.length > previewCount && (
                <button
                onClick={() => setShowAll(!showAll)}
                className="mt-2 text-white font-semibold hover:underline"
                >
                {showAll ? "Show less" : "Show all"}
                </button>
            )}
        </div>
    );
}
