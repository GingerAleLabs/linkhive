import { useState } from "react";

import { useDispatch} from "react-redux";
import {deleteCategory, renameCategory} from "../redux/linksSlice"

import { TrashIcon } from "@heroicons/react/20/solid";
import { PencilSquareIcon } from "@heroicons/react/20/solid";

import Dialog from "./Dialog";
import EditCategory from "./EditCategory";

/*
  This component shows a category card
  category is the name of the category
  link is a link in that category that will be used to get the background image
*/
function CategoryCard({category, link, onClick}) {

    //TODO
    const fallbackImage = "https://placehold.co/150"
    const [imgSrc, setImgSrc] = useState((link !== undefined &&  link.thumbnail) || fallbackImage);

    const [isOverlayShown, setIsOverlayShown] = useState(false);
  
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const dispatch = useDispatch();
  
    const handleTrashClick = (e) =>{
        e.stopPropagation();
        e.preventDefault();
        setIsOverlayShown(true);
    }

    const handleDelete = (e) => {
        dispatch(deleteCategory({ category: category} ));
    }

    const handleEditClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        setIsEditDialogOpen(true);
    }

    return (
        <div 
          className={
            `hexagon relative w-72 h-72 m-2 overflow-hidden bg-neutralLight cursor-pointer
            transform transition duration-200 hover:scale-105 hover:brightness-110`}
          onClick={onClick}
        >
            {imgSrc && (
                <img
                    src={imgSrc}
                    alt={link !== undefined && link.url}
                    className="w-full h-full object-cover"
                    onError={() => setImgSrc(fallbackImage)}
                />
            )}

            {isOverlayShown && (
            <div className={`
                h-full w-full absolute bottom-0 bg-black bg-opacity-80  
                text-white text-center text-md flex items-center justify-center`}>

                    <div>
                        <p className="p-3">
                            You are about to delete this category and all of its links.
                            <br/>Are you sure?
                        </p>

                        <div className="h-6 text-logoYellow flex gap-3 items-center justify-center">
                            <button 
                                onClick={(e) => { e.stopPropagation(); handleDelete(e); }}
                                className="hover:text-logoOrange">Yes</button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); setIsOverlayShown(false); }}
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

                    <p className="text-xl mb-6"> {category} </p>

                    <div className="h-6 opacity-0 group-hover:opacity-100 text-logoYellow flex gap-3 items-center justify-center">
                        <button onClick={handleTrashClick} ><TrashIcon className="w-5 h-5 hover:text-logoOrange"/></button>
                        <button onClick={handleEditClick} ><PencilSquareIcon className="w-5 h-5 hover:text-logoOrange"/></button>
                    </div>
            </div>
        )}

        {/* Edit dialog */}
        {isEditDialogOpen && (
            <Dialog title={"Edit category " + category} onClose={() => setIsEditDialogOpen(false)}>
                <EditCategory
                    oldCategory={category}
                    onSave={(newCategory)=>{
                        setIsEditDialogOpen(false);
                        //edit the model
                        dispatch( renameCategory({
                            oldCategory: category,
                            newCategory: newCategory
                        }))
                    }}
                    onCancel={()=> {
                        setIsEditDialogOpen(false);
                    }}
                />
            </Dialog>
        )}
        </div>
    );
}

export default CategoryCard