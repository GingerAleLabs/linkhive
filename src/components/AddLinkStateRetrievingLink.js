import { useState, useEffect } from "react";
import normalizeUrl from "./utils/normalizeUrl";
import logo from "../logo.svg"

export default function AddLinkStateRetrievingLink({url, linkRetrievalComplete, backToStart}){
    
    const normalizedUrl = normalizeUrl(url);

    const [isError, setIsError] = useState(false);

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
                console.log(error);

                setIsError(true);
            });
        }, []
    );

    if(!isError){
        return (
            <div className="bg-translucentOpaque w-full md:max-w-2xl mt-3 rounded-xl p-10 flex-col justify-items-center">
                <img src={logo} alt="" className="slow-spin w-36 h-36 mb-8"/>
                <p className="text-textColor text-lg md:text-xl text-center">Hang in there, we're loading your link...</p>
            </div>
        );
    }
    else{
        return (
            <div className="bg-translucentOpaque w-full md:max-w-2xl mt-3 rounded-xl p-10 flex-col ">
                <p className="text-textColor bold text-lg md:text-xl">
                    There was a problem loading your link:<br/>
                    <a target="_blank" rel="noreferrer" href={normalizedUrl} className="text-logoOrange">{url}</a>
                    <br/><br/>
                    Please double check that the link is correct and functional.
                </p>
                <button 
                    onClick={() => backToStart()}
                    className="bg-logoYellow text-white px-4 py-2 rounded hover:bg-logoOrange mt-8">
                    Back
                </button>
            </div>
        );
    }
}
