import { useSelector } from "react-redux";
import CategorySection from "./CategorySection";

function CategoriesSection() {
  const linksByCategory = useSelector((state) => state.links.linksByCategory);

  if (!linksByCategory || Object.keys(linksByCategory).length === 0) {
    return (
      <div className="p-10 bg-logoYellow text-textColor">
        <h2 className="font-handwriting text-4xl md:text-6xl mb-2 mt-5">Your links</h2>
        <p>Add your first link!</p>
      </div>
    );
  }

  return (
    <div className="p-10 bg-gradient-to-br from-logoYellow to-logoOrange text-white">
      
      <h2 className="font-handwriting text-3xl md:text-6xl mb-2 mt-5">Your link hive</h2>

      {
        Object.entries(linksByCategory).map(([category, links]) => (
          <CategorySection key={category} category={category} links={links}/>
        ))
      }

    </div>
  );
}

export default CategoriesSection;
