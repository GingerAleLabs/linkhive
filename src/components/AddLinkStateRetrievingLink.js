import { useEffect } from "react";
import normalizeUrl from "./utils/normalizeUrl";
import logo from "../logo.svg"

export default function AddLinkStateRetrievingLink({url, linkRetrievalComplete, backToStart}){
    
    const normalizedUrl = normalizeUrl(url);

    useEffect(
        () => {
            fetch(`https://api.microlink.io/?url=${encodeURIComponent(normalizedUrl)}`)
            .then((response) => response.json())
            .then((jsonData) => {
                let title = jsonData.data.title || jsonData.data.description || '';
                let thumbnail = jsonData.data.image.url || jsonData.data.logo.url || '';
                //console.log(jsonData);
                linkRetrievalComplete(title, thumbnail);
            })
            .catch((error) => {
                console.log(error); //TODO
            });
        }, []
    );

    return (
        <div className="bg-translucentOpaque w-full md:max-w-2xl mt-3 rounded-xl p-10 flex-col justify-items-center">
            <img src={logo} className="slow-spin w-36 h-36 mb-8"/>
            <p className="text-textColor bold text-2xl">Hang in there, we're loading your link...</p>
        </div>
    );
}
