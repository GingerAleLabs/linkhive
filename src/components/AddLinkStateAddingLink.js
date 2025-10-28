import CategorySelect from "./utils/CategorySelect";
import { useState, useRef, useEffect } from "react";

function AddLinkStateAddingLink({url, thumb, title, categories, metaInputComplete}){
    
    //Note textarea -------------------------------
    const [note, setNote] = useState(title);
    const textAreaRef = useRef(null);

    useEffect(() => { //make it preselected on load for easy deletion of the default content
        if (textAreaRef.current && note) {
            textAreaRef.current.focus();
            textAreaRef.current.select(); // selects all text
        }
    }, []);

    const handleNoteChange = (e) =>{
        setNote(e.target.value)
    }
    //----------------------------------------------


    //Category select ------------------------------
    const [category, setCategory] = useState("");

    const onSelect = (selectedCategory) => {
        console.log("You picked " + selectedCategory + ", great choice!")
        setCategory(selectedCategory)
    }
    //-----------------------------------------------


    //Url -------------------------------------------
    const normalizeUrl = (u) => {
        if (!url) return url; // handle empty or undefined
        // Check if url starts with http:// or https:// (case-insensitive)
        if (!/^https?:\/\//i.test(url)) {
            return `https://${url}`;
        }
        return url;
    }
    //-----------------------------------------------

    //Form handling ---------------------------------
    const getIsFormValid = () => {
        const isValid =
        note != "" & category != "";
        //console.log(isValid ? "Form is valid" : "form is not valid");
        return isValid;
    };

    const handleSubmit = (e) => {
        try{
            console.log("All done here");
            metaInputComplete(note, category)
        }
        catch (exc){
            console.log(exc);
        }
        finally{
            e.preventDefault();
        }
    }
    //-----------------------------------------------

    return(
        <div className="p-10 bg-neutralDark text-white flex flex-col items-center gap-5">
            
            <h2 className="text-3xl lg:text-4xl font-bold mb-2 mt-5">Add new link</h2>
            <a target="_blank" href={normalizeUrl(url)} className="hover:text-logoYellow text-lg lg:text-xl">{url}</a>
            
            <div className="flex flex-col md:flex-row gap-3 w-full md:max-w-2xl mt-3">
                
                <img src={thumb} alt={title} className="bg-neutralLight w-full h-full md:w-48 md:h-48 mt-0"/>
                
                <div className=" w-full">
                    <form onSubmit={handleSubmit} >
                        <textarea
                            ref={textAreaRef}
                            value={note}
                            onChange={handleNoteChange}
                            rows={3}
                            className="w-full p-2 border rounded text-textColor"
                        />
                        <CategorySelect categories={categories} selectedCategory={category} onSelect={onSelect} />
                        <button type="submit" disabled={!getIsFormValid()} className="mt-4 bg-logoOrange hover:border-white text-white px-4 py-2 rounded">Save</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddLinkStateAddingLink