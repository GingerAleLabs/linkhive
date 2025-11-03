import { useRef, useState, useEffect } from "react";

import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";

export default function CategoriesMenu({handleCategoryclick, linksByCategory}) {

    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

  const items = [
        {id:1, label:"element1"},
        {id:2, label:"element2"},
        {id:3, label:"element3"},
        {id:1, label:"element1"},
        {id:2, label:"element2"},
        {id:3, label:"element3"},
        {id:1, label:"element1"},
        {id:2, label:"element2"},
        {id:3, label:"element3"},
        {id:1, label:"element1"},
        {id:2, label:"element2"},
        {id:3, label:"element3"},
        {id:1, label:"element1"},
        {id:2, label:"element2"},
        {id:3, label:"element3"},
    ]

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
    };

    useEffect(() => {
        checkScroll();
        const el = scrollRef.current;
        if (!el) return;
        el.addEventListener("scroll", checkScroll);
        window.addEventListener("resize", checkScroll);
        return () => {
        el.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
        };
    }, []);

    const scroll = (dir) => {
        const el = scrollRef.current;
        if (!el) return;
        el.scrollBy({ left: dir * 200, behavior: "smooth" });
    };

    return (
        <div className="relative flex items-center">

            {canScrollLeft && (
                <button 
                    onClick={() => scroll(-1)}
                    className="absolute w-10 h-10 left-2 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white text-linkColor"
                >
                    <ChevronLeftIcon />
                </button>
            )}

            <div
                ref={scrollRef}
                className="flex overflow-x-auto space-x-2 no-scrollbar mx-12"
                style={{
                    scrollbarWidth: "none", // Firefox
                    msOverflowStyle: "none", // IE 10+
                }}
            >
                <div
                    key="__allcategories"
                    onClick = {() => handleCategoryclick("")}
                    className="flex-shrink-0 bg-linkColor text-white px-4 py-2 rounded-full whitespace-nowrap cursor-pointer hover:bg-hoveredLinkColor transition"
                >
                    All categories
                </div>

                {Object.keys(linksByCategory).map((cat) => (
                    <div
                        key={cat}
                        onClick={() => handleCategoryclick(cat)}
                        className="flex-shrink-0 bg-linkColor text-white px-4 py-2 rounded-full whitespace-nowrap cursor-pointer hover:bg-hoveredLinkColor transition"
                    >
                        {cat}
                    </div>
                ))}  
            </div>

            {canScrollRight && (
                <button
                    onClick={() => scroll(1)}
                    className="w-10 h-10 absolute right-2 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white text-linkColor"
                >
                    <ChevronRightIcon/>
                </button>
            )}

            {/* Hide Webkit scrollbar */}
            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                display: none;
                }
            `}</style>
        </div>
  );
}