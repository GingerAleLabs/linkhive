import { useDispatch} from "react-redux";
import {deleteCategory, renameCategory} from "../redux/linksSlice"

import EditCategory from "./EditCategory";
import HexagonCard from "./utils/HexCard";

/*
  This component shows a category card
  category is the name of the category
  link is a link in that category that will be used to get the background image
*/
function CategoryCard({category, link, onClick}) {

    const dispatch = useDispatch();

    const handleDelete = (e) => {
        dispatch(deleteCategory({ category: category} ));
    }

    const editProps = {
            oldCategory: category,
            onSave: ({newCategory})=>{
                //edit the model
                dispatch( renameCategory({
                    oldCategory: category,
                    newCategory: newCategory
                }))
            }
        };
  
    return (
        <HexagonCard
            text={category}
            bgImage={(link !== undefined &&  link.thumbnail)}
            onClick={onClick}
            deleteMessage="You are about to delete this category and all of its links."
            onDelete={handleDelete}
            editTitle = {"Edit category " + category}
            editComponent={EditCategory}
            editProps = {editProps}

            className="text-md md:text-xl"
            overlayLinesClosed={1}
        />
    )
}

export default CategoryCard