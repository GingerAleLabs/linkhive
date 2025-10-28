import { useState } from "react";
import LinkCard from "./LinkCard"

function CategorySection({ category, links }) {
    const previewItemsNumber = 2;
    const [showAll, setShowAll] = useState(false);
    const displayCount = showAll ? links.length : previewItemsNumber; 

    return (
        <div className="mb-6">

        <h3 className="text-xl font-bold mt-16 mb-4">{category} ({links.length})</h3>
        <hr className="mb-8"/>

        <div className="flex flex-wrap">
            {links.slice(0, displayCount).map((link) => (
            <LinkCard key={link.url} link={link} />
            ))}
        </div>
        {links.length > previewItemsNumber && (
            <button
            onClick={() => setShowAll(!showAll)}
            className="mt-2 text-logoOrange font-semibold hover:underline"
            >
            {showAll ? "Show less" : `Show more (${links.length - previewItemsNumber})`}
            </button>
        )}
        </div>
    );
}

export default CategorySection