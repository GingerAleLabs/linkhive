import { useState } from "react";

/*
  This component shows a category card
  category is the name of the category
  link is a link in that category that will be used to get the background image
*/
function CategoryCard({category, link, onClick}) {

    //TODO
    const fallbackImage = "https://placehold.co/150"
    const [imgSrc, setImgSrc] = useState((link !== undefined &&  link.thumbnail) || fallbackImage);

    return (
        <div 
          className={
            `hexagon relative w-72 h-72 m-2 overflow-hidden bg-neutralLight cursor-pointer
            transform transition duration-200 hover:scale-105 hover:brightness-110`}
          onClick={onClick}
        >
            {imgSrc && (
                <img
                    src={imgSrc}
                    alt={link !== undefined && link.url}
                    className="w-full h-full object-cover"
                    onError={() => setImgSrc(fallbackImage)}
                />
            )}

            <div className="absolute bottom-0 bg-black bg-opacity-50 w-full h-1/3 text-white text-center p-4 text-2xl">
                {category}
            </div>
        </div>
    );
}

export default CategoryCard