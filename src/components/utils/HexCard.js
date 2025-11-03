import { React, useState } from "react";

import { primaryInput, deviceType, supportsPointerEvents } from "detect-it";

import { TrashIcon } from "@heroicons/react/20/solid";
import { PencilSquareIcon } from "@heroicons/react/20/solid";
import { EyeIcon } from "@heroicons/react/20/solid";

import Placeholder from "../../assets/img/placeholder.svg"

import Dialog from "./Dialog";

/*
  This component shows a hexagon card
  Each card has:
    - a description text
    - a background image (url)
    - an onClick handler:
        - on devices with hover capabilities, the onClick is triggered when the user clicks the card
        - on othe devices, clicking the card shows the controls and the eye button triggers this onClick
  Each card can also be edited/deleted and shows those controls 
  in a different way dependingly on the current ability of the device to hover.
  Hence, the hexagon card also receives: 
    - a delete message
    - an onDelete handler
    - a component to be shown as edit dialog, its title and its props
  It also takes as param the number of lines to show when the overlay is closed  
*/
export default function HexagonCard({
        text, bgImage, 
        onClick,
        deleteMessage, onDelete,
        editTitle, editComponent: EditComponent, editProps,
        className,
        overlayLinesClosed
    }) {

    //background
    const [imgSrc, setImgSrc] = useState( bgImage || Placeholder);

    // delete ------------------------------------------------------------------------
    const [isDeleteOverlayShown, setIsDeleteOverlayShown] = useState(false);

    const handleTrashClick = (e) =>{
        e.stopPropagation();
        e.preventDefault();
        setIsDeleteOverlayShown(true);
    }

    // /delete -----------------------------------------------------------------------
  
    // edit --------------------------------------------------------------------------
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const handleEditClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        setIsEditDialogOpen(true);
    }

    // /edit --------------------------------------------------------------------------

    // does the device support hovering?
    const canHover = deviceType !== 'touchOnly'
    /*
    console.log("primary input "+primaryInput)
    console.log("device type "+deviceType)
    console.log("supports mouse events "+supportsPointerEvents)
    console.log("can hover "+canHover);
    */
   
    // descr overlay ------------------------------------------------------------
    const lineClamp = "line-clamp-"+overlayLinesClosed;

    //this is a fallback for devices without hovering.
    //if the user taps the card, if the overlay is not shown the onClick trigger won't be fired
    //instead, the overlay wil be shown. From there, 
    const [areControlsShown, setAreControlsShown] = useState(false);
    // /descr overlay ------------------------------------------------------------

    return (
        <div 
          className={
            `hexagon relative w-40 md:w-72 h-40 md:h-72 m-2 
            overflow-hidden bg-neutralLight cursor-pointer
            transform transition duration-200 hover:scale-105 hover:brightness-110 
            ${className}`}
            onClick= { (e) => {
                if(canHover) onClick(e);
                else setAreControlsShown(!areControlsShown)
            }}
        >
            {imgSrc && (
                <img
                    src={imgSrc}
                    alt={text}
                    className="w-full h-full object-cover"
                    onError={() => setImgSrc(Placeholder)}
                />
            )}

            {isDeleteOverlayShown && (
            <div className={`
                h-full w-full absolute bottom-0 bg-black bg-opacity-80  
                text-white text-center text-sm md:text-md flex items-center justify-center`}>

                    <div>
                        <p className="p-3">
                            {deleteMessage}
                            <br/>Are you sure?
                        </p>

                        <div className="h-6 text-logoYellow flex gap-3 items-center justify-center">
                            <button 
                                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                                className="hover:text-logoOrange">Yes</button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); setIsDeleteOverlayShown(false); }}
                                className="hover:text-logoOrange">Cancel</button>
                        </div>
                    </div>
            </div>
        )}

        {!isDeleteOverlayShown && (
            <div className={`group 
                ${canHover || !areControlsShown ? "h-1/2 md:h-1/3" : "h-2/3 md:h-1/2" } 
                ${canHover && "hover:h-2/3 hover:md:h-1/2"}
                absolute bottom-0 bg-black bg-opacity-60 w-full 
                text-white text-center p-3`}>

                    <p className={`mb-3 md:mb-6 ${lineClamp}`}> {text} </p>

                    {(canHover || areControlsShown) &&
                        <div className="h-6 opacity-100 md:opacity-0 group-hover:opacity-100 text-logoYellow flex gap-5 items-center justify-center">
                            <button onClick={handleEditClick} ><PencilSquareIcon className="w-6 h-6 hover:text-logoOrange"/></button>
                            {(!canHover &&
                                <button onClick={onClick} ><EyeIcon className="w-6 h-6 hover:text-logoOrange"/></button>
                            )}
                            <button onClick={handleTrashClick} ><TrashIcon className="w-6 h-6 hover:text-logoOrange"/></button> 
                        </div>
                    }
            </div>
        )}

        {/* Edit dialog */}
        {isEditDialogOpen && (
            <Dialog title={editTitle} onClose={() => setIsEditDialogOpen(false)}>
                <EditComponent
                    {...editProps}

                    onSave = {(props) => {
                        editProps.onSave(props);
                        setIsEditDialogOpen(false);
                    }}

                    onCancel= {() => {
                        setIsEditDialogOpen(false);
                    }}
                />
                
            </Dialog>
        )}
        </div>
    );
}