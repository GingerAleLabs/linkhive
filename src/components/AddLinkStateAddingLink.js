import CategorySelect from "./utils/CategorySelect";
import { useState, useRef, useEffect } from "react";
import normalizeUrl from "./utils/normalizeUrl";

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
        <>
            
            <div className="bg-translucentOpaque flex flex-col md:flex-row gap-3 w-full md:max-w-2xl mt-3 rounded-xl p-10">
                
                <div className="bg-neutralDark w-48 h-48 mt-0 flex items-center justify-center overflow-hidden">
                    <img
                        className="w-full h-full object-cover"
                        src={thumb}
                        alt={title}
                    />
                </div>
                
                <div className=" w-full">

                    <a target="_blank" href={normalizeUrl(url)} className="mb-2 hover:text-logoOrange text-textColor text-md lg:text-lg line-clamp-1 ">{url}</a>
            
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
        </>
    )
}

export default AddLinkStateAddingLink