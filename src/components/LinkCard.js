import { useState } from "react";
import { TrashIcon } from "@heroicons/react/20/solid";
import { PencilSquareIcon } from "@heroicons/react/20/solid";

function LinkCard({ link }) {

    //TODO
    const fallbackImage = "https://placehold.co/150"
    const [imgSrc, setImgSrc] = useState(link.thumbnail || fallbackImage);

    //console.log(link);
    //console.log(imgSrc);

    return (
  <div className="hexagon relative w-72 h-72 m-2 shadow-lg overflow-hidden bg-neutralLight">
    {link.thumbnail && (
      <img
        src={imgSrc}
        alt={link.url}
        className="w-full h-full object-cover"
        onError={() => setImgSrc(fallbackImage)}
      />
    )}

    <div className={`
      group
      h-1/3 hover:h-1/2
      absolute bottom-0 bg-black bg-opacity-60 w-full 
       text-white text-center p-3 text-sm`}>
      <p className="line-clamp-2 group-hover:line-clamp-4 mb-3 min-h-10">
        {link.notes}
      </p>
      <div className="h-6 opacity-0 group-hover:opacity-100 text-logoYellow flex gap-3 items-center justify-center">
        <button><TrashIcon className="w-5 h-5 hover:text-logoOrange"/></button>
        <button><PencilSquareIcon className="w-5 h-5 hover:text-logoOrange"/></button>
      </div>
    </div>
  </div>
);

}



export default LinkCard