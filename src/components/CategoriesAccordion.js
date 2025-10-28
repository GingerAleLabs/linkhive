import { useSelector } from "react-redux";

function CategoriesAccordion() {
  const linksByCategory = useSelector((state) => state.links.linksByCategory);

  console.log(linksByCategory);

  if (!linksByCategory || Object.keys(linksByCategory).length === 0) {
    return (
      <div className="p-10 bg-logoYellow text-textColor">
        <h2 className="font-handwriting text-4xl md:text-6xl mb-2 mt-5">Your links</h2>
        <p>No links found.</p>
      </div>
    );
  }

  return (
    <div className="p-10 bg-logoYellow text-textColor">
      <h2 className="font-handwriting text-3xl md:text-6xl mb-2 mt-5">Your links</h2>

      {Object.entries(linksByCategory).map(([category, links]) => (
        <div key={category} className="mb-4">
          <h3 className="text-xl font-bold mb-1">{category}</h3>
          {links.map((link) => (
            <p key={link.url} className="pl-4">
              {link.title}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CategoriesAccordion;
