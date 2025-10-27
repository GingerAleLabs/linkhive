import { useState } from "react"
import logo from "../logo.svg"

function AddLink() {

    /*
        UI can be in the following states:
        - start: displays input for a link
        - addingLink: user has input a link, the system processes it and let the user add a note
    */
    const [uiState, setUiState] = useState('start');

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
        setUiState('addingLink')
        e.preventDefault();
    };

    switch(uiState){
        case 'start':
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
        case 'addingLink':
            //TODO: useEffect to retrieve metadata and double check that the url is not broken
            var linkThumb = logo;
            var linkTitle = "TaiChi Journey on Instagram: &quot;Don’t forget to follow @taichi__journey for more easy and effective workouts!";
            
            return(
                <div className="p-10 bg-neutralDark text-white flex flex-col items-center gap-4">
                    <div className="flex items-center gap-3 w-full md:max-w-2xl">
                        <img src={linkThumb} className="bg-neutralLight"/>
                        <div className="">
                            <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-2">{url.value}</h2>
                            <p className="text-textColor text-sm md:text-base">{linkTitle}</p>
                            <form>
                                <button type="submit"className="mt-4 bg-logoOrange hover:bg-white text-white px-4 py-2 rounded">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            )
        default:
            return (<></>);
    }
}

export default AddLink