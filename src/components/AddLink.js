import { useState, useRef } from "react"

import AddLinkStateStart from "./AddLinkStateStart";
import AddLinkStateAddingLink from "./AddLinkStateAddingLink";

import { useDispatch, useSelector } from "react-redux";
import { addLink, removeLink } from "../redux/linksSlice";
import { createLink } from "../model/linkCrud";
import AddLinkStateRetrievingLink from "./AddLinkStateRetrievingLink";

import { setOpenCategory } from "../redux/uiSlice";

function AddLink() {

    //redux => global state
    const linksByCategory = useSelector((state) => state.links.linksByCategory);
    const dispatch = useDispatch();

    //refs to the variables that will be valorized step by step
    var url = useRef('');
    var thumbnail = useRef('');
    var title = useRef('');
    var notes = useRef('');
    var category = useRef('');

    /*
        UI can be in the following states:
        - start: displays input for a link
        - retrievingLink: displays a placeholder, the system processes the link
            - if the link is functioning, we move on to addingLink
            - if the link is broken, we display an error and go back to start
        - addingLink: the system has retrieve the data from the link and lets the user add a note + category
    */
    const [uiState, setUiState] = useState('start');

    /*
        STATE START
        urlInputComplete is drilled down to the AddLinkStateStart component
        AddLinkStateStart will retrieve the URL from the user
        when it has it, it will call this function
        urlInputComplete modifies the url variable with the user input
        and subsequently changes the ui state of the AddLink component
    */
    
    const urlInputComplete = (inputUrl) => {
        url.current = inputUrl;
        setUiState('retrievingLink');
    }
    
    //In case the user cancels the new link, or something is wrong with the link provided
    //Brings the UI back to the state start
    const backToStart = () => {
        url.current = '';
        thumbnail.current = '';
        title.current = '';
        notes.current = '';
        category.current = '';
        setUiState('start');
    }

    /*
        STATE RETRIEVING_LINK
    */
    const linkRetrievalComplete = (retrievedTitle, retrievedThumb) => {
        title.current = retrievedTitle || "Add a description for your link";
        thumbnail.current = retrievedThumb || "https://placehold.co/150";
        setUiState('addingLink')
    }


    /*
        STATE ADDING_LINK

    */
    const metaInputComplete = (inputNote, inputCategory) => {
        notes.current = inputNote;
        category.current = inputCategory;
        
        const newLink = createLink(url.current, notes.current, thumbnail.current);
        dispatch(addLink({ category: inputCategory, link: newLink }));

        setUiState('start'); //user can add an other link if they want
        
        dispatch(setOpenCategory(inputCategory));
    }

    var stateComponent = '';

    switch(uiState){

        case 'start':
            stateComponent = (
                <AddLinkStateStart urlInputComplete={urlInputComplete}/>
            );
            break;
        case 'retrievingLink':
            stateComponent = (
                <AddLinkStateRetrievingLink 
                    url={url.current} linkRetrievalComplete={linkRetrievalComplete} backToStart={backToStart}/>
            );
            break;
        case 'addingLink':
            var categories = Object.keys(linksByCategory);
            stateComponent = (
                <AddLinkStateAddingLink 
                    url={url.current} thumb={thumbnail.current} title={title.current} categories={categories} 
                    metaInputComplete={metaInputComplete}  backToStart={backToStart}/>
            );
            break;
        default: break;
    }

    return (
        <div className="p-10 text-white flex flex-col items-center gap-5">
            
            <h2 className="font-handwriting text-4xl md:text-6xl mb-2 mt-5">Add a link to the hive</h2>

            {stateComponent}

        </div>
    )

}

export default AddLink