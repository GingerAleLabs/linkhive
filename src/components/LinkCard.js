import { useState } from "react";

function LinkCard({ link }) {

    //TODO
    const fallbackImage = "https://placehold.co/150"
    const [imgSrc, setImgSrc] = useState(link.thumbnail || fallbackImage);

    return (
        <div className="hexagon relative w-80 h-80 m-2 shadow-lg overflow-hidden bg-neutralLight">
        {link.thumbnail && (
            <img
                src={imgSrc}
                alt={link.url}
                className="w-full h-full object-cover"
                onError={() => setImgSrc(fallbackImage)}
            />
        )}

      <div className="absolute bottom-0 bg-black bg-opacity-50 w-full h-1/3 text-white text-center p-4 text-sm">
        {link.notes}
      </div>
    </div>
  );
}



export default LinkCard