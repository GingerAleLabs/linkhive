import { useSelector, useDispatch } from "react-redux";

import CategorySection from "./CategorySection";
import CategoryCard from "./CategoryCard";
import { setOpenCategory } from "../redux/uiSlice";

function CategoriesSection() {
    const linksByCategory = useSelector((state) => state.links.linksByCategory);
    const dispatch = useDispatch();

    //console.log(linksByCategory)
    
    const openCategory = useSelector((state) => state.ui.openCategory);
    //if that catgory no longer exists, maybe because it was deleted,
    //I'll just open the categories page
    if(linksByCategory[openCategory] === undefined){
        dispatch(setOpenCategory(''));
    }

    const handleCategoryclick = (cat) => {
        //alert ("You clicked "+cat);
        dispatch(setOpenCategory(cat));
    }

    if (!linksByCategory || Object.keys(linksByCategory).length === 0) {
        return (
        <div className="p-10 bg-logoYellow text-textColor">
            <h2 className="font-handwriting text-4xl md:text-6xl mb-2 mt-5">Your links</h2>
            <p>Add your first link!</p>
        </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-logoYellow to-logoOrange text-white">

        {
            //if I'm not showing a specific category, I'll display all the available categories
            openCategory === "" && (
            <div className="p-10 flex flex-wrap gap-4  justify-center">
                {Object.entries(linksByCategory).map(([cat, links]) => (

                //for each category, I print a card with the image of the first link and the name
                //assuming, by design, I don't have any empty categories
                <CategoryCard 
                    key={cat} category={cat} link={links[0]} 
                    onClick={() => handleCategoryclick(cat)}
                />
                
                ))}
            </div>
            )
        }
        
        {
            //Otherwise I print out a sidebar menu and the specific section
            openCategory !== "" && (
            <div className = "flex">
                {/* Sidebar */}
                <aside className = "w-48 bg-translucent shadow-lg text-textColor p-4 flex flex-col">
                
                <button className="text-xl text-left font-semibold mb-6 mt-12 hover:text-logoOrange"
                    onClick = {() => handleCategoryclick("")}>
                    Your categories
                </button>
                
                <nav className = "flex flex-col gap-3 items-start">
                    {Object.keys(linksByCategory).map((cat) => (
                    <button className="hover:text-logoOrange text-left" key={cat} onClick={() => handleCategoryclick(cat)}>{cat}</button>
                    ))}
                </nav>

                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6 ">
                    <CategorySection 
                        category={openCategory} links={linksByCategory[openCategory]}
                    />
                </main>
            </div>
            ) 
        }

        </div>
    );
}

export default CategoriesSection;
