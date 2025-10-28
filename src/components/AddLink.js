import { useState, useRef } from "react"

import AddLinkStateStart from "./AddLinkStateStart";
import AddLinkStateAddingLink from "./AddLinkStateAddingLink";

import { useDispatch, useSelector } from "react-redux";
import { addLink, removeLink } from "../redux/linksSlice";

function AddLink() {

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
    var url = useRef('');
    const urlInputComplete = (inputUrl) => {
        url.current = inputUrl;
        setUiState('addingLink'); //TODO should be retrievingLink
    }
    
    /*
        STATE RETRIEVING_LINK
        this will set the variables thumb + title
        TODO
    */
    var thumb = "https://placehold.co/150";
    var title = "Bla bla bla dedscription TODO";
    


    /*
        STATE ADDING_LINK

    */
    var note = useRef('');
    var category = useRef('');
    const metaInputComplete = (inputNote, inputCategory) => {
        note.current = inputNote;
        category.current = inputCategory;
        
        const newLink = {
            url: url.current,
            thumb: thumb,
            note: note.current,
            category: category.current,
            timestamp: new Date()
        }

        console.log(newLink);

        setUiState('start'); //user can add an other link if they want
        //TODO notify parent component, modify the global state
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
                //TODO: useEffect to retrieve metadata and double check that the url is not broken
                <p>TODO</p>
            );
            break;
        case 'addingLink':
            var categories = ["travels", "makeup", "psychology", "masters"]; //TODO
            stateComponent = (
                <AddLinkStateAddingLink url={url.current} thumb={thumb} title={title} categories={categories} metaInputComplete={metaInputComplete}/>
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