import { useState } from "react"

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
        <p className="FieldError">Please check your link</p> : ''
        );
    };
    /* /URL ---------------------------- */
    
    const handleSubmit = (e) => {
        urlInputComplete(url.value)
        e.preventDefault();
    };

    return(
        <>
            <div className="p-10 bg-neutralDark text-white flex flex-col items-center gap-4">
                <form onSubmit={handleSubmit}>
                    <div className="flex items-center gap-3 w-full max-w-md">
                        <input
                        type="text"
                        placeholder="Paste a link here..."
                        value={url.value}
                        onChange={handleUrlChange}
                        className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-logoOrange focus:border-transparent text-gray-700"
                        />
                        <button
                            type="submit"
                            disabled={!getIsUrlValid()} 
                            className="border-2 border-logoOrange text-logoOrange text-xl w-12 h-12 rounded-full flex items-center justify-center hover:bg-white">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                            </svg>
                        </button>
                        <UrlErrorMessage/>
                    </div>
                </form>
            </div>
        </>
    );

}

export default AddLinkStateStart