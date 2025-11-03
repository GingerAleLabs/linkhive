import { useDispatch} from "react-redux";
import { editLink, removeLink } from "../redux/linksSlice";

import EditLink from "./EditLink";

import HexagonCard from "./utils/HexCard";

import normalizeUrl from "./utils/normalizeUrl";

function LinkCard({ category, link, isOnlyChild }) {

    const dispatch = useDispatch();

    const onClick = () => {
        const url = normalizeUrl(link.url);
        window.open(url, "_blank", "noopener,noreferrer");
    }

    const deleteMessage = !isOnlyChild ?
                                "You are about to delete this link.":
                                "You are about to delete this link and its category."
    const handleDelete = () => {
        dispatch(removeLink({ category: category, id: link.id }));
    }

    const editProps = {
            url: link.url,
            thumb: link.thumbnail,
            oldNotes: link.notes,
            oldCategory: category,

            onSave: ({newNotes, newCategory})=>{
                //edit the model
                dispatch( editLink({
                    id:link.id,
                    oldCategory: category,
                    newCategory: newCategory,
                    notes: newNotes
                }))
            }
        };
  
    return (
        <HexagonCard
            text={link.notes}
            bgImage={(link !== undefined &&  link.thumbnail)}
            onClick={onClick}
            deleteMessage={deleteMessage}
            onDelete={handleDelete}
            editTitle = {"Edit link"}
            editComponent={EditLink}
            editProps={editProps}

            className="text-xs md:text-sm"
            overlayLinesClosed={2}
        />
    )

}



export default LinkCard