import EditLink from "./EditLink";

function AddLinkStateAddingLink({url, thumb, title, metaInputComplete, backToStart}){
    
    return (
        <EditLink
            url={url}
            thumb={thumb}
            oldNotes={title}
            onSave={metaInputComplete}
            onCancel={backToStart}
        />
    );
}

export default AddLinkStateAddingLink