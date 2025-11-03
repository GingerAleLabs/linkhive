import { useSelector, useDispatch } from "react-redux";

import CategorySection from "./CategorySection";
import CategoryCard from "./CategoryCard";
import { setOpenCategory } from "../redux/uiSlice";
import CategoriesMenu from "./CategoriesMenu";

function CategoriesSection() {
    const linksByCategory = useSelector((state) => state.links.linksByCategory);
    const dispatch = useDispatch();

    //console.log(linksByCategory)
    
    let openCategory = useSelector((state) => state.ui.openCategory);
    //if that catgory no longer exists, maybe because it was deleted,
    //I'll just open the categories page
    if(linksByCategory[openCategory] === undefined){
        openCategory = '';
    }

    const handleCategoryclick = (cat) => {
        //alert ("You clicked "+cat);
        dispatch(setOpenCategory(cat));
    }

    if (!linksByCategory || Object.keys(linksByCategory).length === 0) {
        return (
        <div className="p-10 text-center bg-gradient-to-br from-logoYellow to-logoOrange text-white pt-10 min-h-96">
            <div className="flex flex-row gap-6 justify-center">
                <div className="hexagon bg-gradient-to-br from-neutralDark to-neutralLight w-24 md:w-72 h-24 md:h-72"/>
                <div className="hexagon bg-gradient-to-br from-neutralDark to-neutralLight w-24 md:w-72 h-24 md:h-72"/>
                <div className="hexagon bg-gradient-to-br from-neutralDark to-neutralLight w-24 md:w-72 h-24 md:h-72"/>
            </div>
            <h2 className="font-handwriting text-3xl md:text-5xl mb-2 mt-5">Once you add a link, you'll find it here!</h2>
        </div>
        );
    }

    return (
            
        <div className="bg-gradient-to-br from-logoYellow to-logoOrange text-white pt-4 md:pt-8">

            <CategoriesMenu linksByCategory={linksByCategory} handleCategoryclick={handleCategoryclick}/>

            <div className="p-4 md:p-10">

                {
                    //if I'm not showing a specific category, I'll display all the available categories
                    openCategory === "" && ( 

                        <div className="py-8 md:py-16">

                            <h2 className="font-handwriting text-4xl md:text-6xl ml-4 md:ml-8 mb-2 md:mb-4">All categories</h2>
                            <hr className="mb-8 md:mb-16"/>
                            
                            <div className="flex flex-wrap gap-2 md:gap-4">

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
                        <div className = "flex-1">
                            <CategorySection 
                                category={openCategory} links={linksByCategory[openCategory]}
                            />
                        </div>
                    ) 
                }
            </div> 
        </div>
    );
}

export default CategoriesSection;
