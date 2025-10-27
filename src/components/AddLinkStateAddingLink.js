function AddLinkStateAddingLink({url, thumb, title}){
    return(
        <div className="p-10 bg-neutralDark text-white flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 w-full md:max-w-2xl">
                <img src={thumb} alt={title} className="bg-neutralLight"/>
                <div className="">
                    <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-2">{url}</h2>
                    <p className="text-textColor text-sm md:text-base">{title}</p>
                    <form>
                        <button type="submit"className="mt-4 bg-logoOrange hover:bg-white text-white px-4 py-2 rounded">Save</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddLinkStateAddingLink