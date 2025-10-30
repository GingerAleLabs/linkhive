import { Fragment, useState } from "react";

import { useDispatch} from "react-redux";
import { removeLink } from "../redux/linksSlice";

import { TrashIcon } from "@heroicons/react/20/solid";
import { PencilSquareIcon } from "@heroicons/react/20/solid";

import { Dialog, DialogTitle, DialogPanel, Transition, TransitionChild } from "@headlessui/react";

import EditLink from "./EditLink";
import { editLink } from "../redux/linksSlice";

function LinkCard({ category, link, isOnlyChild }) {

    //TODO
    const fallbackImage = "https://placehold.co/150"
    const [imgSrc, setImgSrc] = useState(link.thumbnail || fallbackImage);

    const [isOverlayShown, setIsOverlayShown] = useState(false);

    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const dispatch = useDispatch();

    //console.log(link);
    //console.log(imgSrc);
    const handleTrashClick = () =>{
        setIsOverlayShown(true);
    }

    const handleDelete = () => {
        dispatch(removeLink({ category: category, id: link.id }));
    }

    const handleEditClick = () =>{
        setIsEditDialogOpen(true);
    }

    return (

        <div className={
            `hexagon relative w-72 h-72 m-2 overflow-hidden bg-neutralLight
            transform transition duration-200 hover:scale-105 hover:brightness-110`}>
        {
            //link image as background
            link.thumbnail && (
                <a href={link.url} target="_blank" rel="noreferrer">
                    <img
                        src={imgSrc}
                        alt={link.url}
                        className="w-full h-full object-cover"
                        onError={() => setImgSrc(fallbackImage)}
                    />
                </a>
            )
        }

        {isOverlayShown && (
            <div className={`
                h-full w-full absolute bottom-0 bg-black bg-opacity-80  
                text-white text-center text-md flex items-center justify-center`}>

                    <div>
                        <p className="p-3">
                            { !isOnlyChild ?
                                "You are about to delete this link.":
                                "You are about to delete this link and its category."
                            }
                            <br/>Are you sure?
                        </p>

                        <div className="h-6 text-logoYellow flex gap-3 items-center justify-center">
                            <button 
                                onClick={handleDelete}
                                className="hover:text-logoOrange">Yes</button>
                            <button 
                                onClick={()=>{setIsOverlayShown(false)}}
                                className="hover:text-logoOrange">Cancel</button>
                        </div>
                    </div>
            </div>
        )}

        {!isOverlayShown && (
            <div className={`
                group  h-1/3 hover:h-1/2
                absolute bottom-0 bg-black bg-opacity-60 w-full 
                text-white text-center p-3 text-sm`}>

                    <p className="line-clamp-2 group-hover:line-clamp-4 mb-3 min-h-10">
                    {link.notes}
                    </p>

                    <div className="h-6 opacity-0 group-hover:opacity-100 text-logoYellow flex gap-3 items-center justify-center">
                    <button><TrashIcon onClick={handleTrashClick} className="w-5 h-5 hover:text-logoOrange"/></button>
                    <button><PencilSquareIcon onClick={handleEditClick} className="w-5 h-5 hover:text-logoOrange"/></button>
                    </div>
            </div>
        )}

        {/* Edit dialog */}
        {isEditDialogOpen && (
            <Transition appear show={isEditDialogOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setIsEditDialogOpen(false)}>
                
                    {/* Background overlay */}
                    <TransitionChild as={Fragment}
                        enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100"
                        leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
                    </TransitionChild>

                    {/* Centered panel */}
                    <div className="fixed inset-0 flex items-center justify-center p-4">
                        <TransitionChild as={Fragment}
                            enter="ease-out duration-300" enterFrom="opacity-0 scale-95 translate-y-4" enterTo="opacity-100 scale-100 translate-y-0"
                            leave="ease-in duration-200" leaveFrom="opacity-100 scale-100 translate-y-0" leaveTo="opacity-0 scale-95 translate-y-4"
                        >
                            <DialogPanel
                                className="w-full md:max-h-[80vh] md:h-auto md:w-auto
                                bg-white rounded-2xl p-6  shadow-xl overflow-y-auto"
                            >
                                <DialogTitle className="text-xl font-semibold mb-4">
                                    Edit link
                                </DialogTitle>

                                <EditLink
                                    url={link.url}
                                    thumb={link.thumbnail}
                                    oldNotes={link.notes}
                                    oldCategory={category}
                                    onSave={(newNotes, newCategory)=>{
                                        setIsEditDialogOpen(false);
                                        //edit the model
                                        dispatch( editLink({
                                            id:link.id,
                                            oldCategory: category,
                                            newCategory: newCategory,
                                            notes: newNotes
                                        }))
                                    }}
                                    onCancel={()=> {
                                        setIsEditDialogOpen(false);
                                    }}
                                />
                                
                            </DialogPanel>
                        </TransitionChild>
                    </div> {/*centered panel*/}
                </Dialog>
            </Transition>
        )}

    </div>
);

}



export default LinkCard