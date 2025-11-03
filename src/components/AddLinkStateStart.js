import { useState } from "react"
import { ArrowRightIcon } from "@heroicons/react/20/solid";


function AddLinkStateStart({urlInputComplete}){

    /* URL ---------------------------- */
    const [url, setUrl] = useState({
        value: "",
        isTouched: false,
    });

    const getIsUrlValid = () => {
        const pattern = /^(?:(?:https?:\/\/)?(?:www\.)[\w-]+\.[a-z]{2,}(?:\/[^\s]*)?|(?:https?:\/\/)?[\w-]+\.[a-z]{2,}(?:\/[^\s]*)?)$/i;
        return pattern.test(url.value);
    }

    const handleUrlChange = (e) => {
        setUrl({
            value : e.target.value,
            isTouched: e.target.value !== ''
        });
    }

    const UrlErrorMessage = () => {
        return (
        (url.isTouched && !getIsUrlValid()) ?
        <p className="text-white">Please check your link</p> : ''
        );
    };
    /* /URL ---------------------------- */
    
    const handleSubmit = (e) => {
        urlInputComplete(url.value)
        e.preventDefault();
    };

    return (
        <div className="w-screen p-6">

            <form
                onSubmit={handleSubmit} 
                className="w-full max-w-2xl mx-auto flex gap-2">
                
                {/* Left div (input container) */}
                <div className="flex-1 min-w-0">
                    <input
                        type="text"
                        autoCapitalize="none" 
                        spellCheck="false"
                        placeholder="Paste or type a link here..."
                        value={url.value}
                        onChange={handleUrlChange}
                        className="w-full h-10 px-2"
                    />
                    <UrlErrorMessage />
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className="w-10 h-10 bg-logoYellow flex-shrink-0 rounded-full flex items-center justify-center hover:bg-logoOrange"
                    >
                    <ArrowRightIcon className="w-5 h-5 text-white" />
                </button>
            </form>
        </div>

    )

}

export default AddLinkStateStart