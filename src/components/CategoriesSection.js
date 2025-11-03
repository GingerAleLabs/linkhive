import { useSelector, useDispatch } from "react-redux";

import CategorySection from "./CategorySection";
import CategoryCard from "./CategoryCard";
import { setOpenCategory } from "../redux/uiSlice";
import CategoriesMenu from "./CategoriesMenu";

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
            
        <div className="bg-gradient-to-br from-logoYellow to-logoOrange text-white pt-10">

            <CategoriesMenu linksByCategory={linksByCategory} handleCategoryclick={handleCategoryclick}/>

            {
                //if I'm not showing a specific category, I'll display all the available categories
                openCategory === "" && ( 
                    <div className="py-20 px-6">
                        
                        <div className="flex flex-wrap gap-4  justify-center">

                            {Object.entries(linksByCategory).map(([cat, links]) => (

                                //for each category, I print a card with the image of the first link and the name
                                //assuming, by design, I don't have any empty categories
                                <CategoryCard 
                                    key={cat} category={cat} link={links[0]} 
                                    onClick={() => handleCategoryclick(cat)}
                                />
                            
                            ))}
                        </div>
                    </div>
                )
            }
            
            {
                //Otherwise I print out the specific section
                openCategory !== "" && (
                <div className = "flex">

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
