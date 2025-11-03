//import { useState } from "react";

import { useDispatch} from "react-redux";

import LinkCard from "./LinkCard"


export default function CategorySection({ category, links }) {


    if (links === undefined) links = [];
    //const displayedLinks = showAll ? links : links.slice(0, previewCount);    

    return (
        <div className="py-8 md:py-16">
            <h2 className="font-handwriting text-4xl md:text-6xl ml-4 md:ml-8 mb-2 md:mb-4">{category}</h2>
            <hr className="mb-8 md:mb-16"/>

            <div className="flex flex-wrap gap-2 md:gap-4">
                {links.map((link) => (
                    <LinkCard key={link.id} link={link} category={category} isOnlyChild={links.length===1}/>
                ))}
            </div>

            {/*links.length > previewCount && (
                <button
                onClick={() => setShowAll(!showAll)}
                className="mt-2 text-white font-semibold hover:underline"
                >
                {showAll ? "Show less" : "Show all"}
                </button>
            )*/}
        </div>
    );
}
