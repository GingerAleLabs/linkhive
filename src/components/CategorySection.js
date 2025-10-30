import { useState } from "react";

import { useDispatch} from "react-redux";
import { removeLink } from "../redux/linksSlice";

import LinkCard from "./LinkCard"


export default function CategorySection({ category, links, onDelete }) {
    const [showAll, setShowAll] = useState(false);
    const previewCount = 3; // show 3 cards initially

    const dispatch = useDispatch();

    if (links === undefined) links = [];
    const displayedLinks = showAll ? links : links.slice(0, previewCount);    

    const onLinkDelete = (link) => {
        //I delete this specific link
        

        //If it was the last one, the whole category is deleted
        //In this case, I fire the onDelete on the whole category
        if(links.length == 1){
            onDelete()
        }
    }

    return (
        <div className="py-20 px-6">
            <h2 className="font-handwriting text-3xl md:text-6xl mb-16">{category}</h2>

            <div className="p-2 flex flex-wrap gap-4 justify-center">
                {displayedLinks.map((link) => (
                    <LinkCard key={link.id} link={link} onDelete={() => {onLinkDelete(link)}} />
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
