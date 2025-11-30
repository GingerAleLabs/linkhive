import Header from "./components/Header";
import AddLink from "./components/AddLink";
import CategoriesSection from "./components/CategoriesSection";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <div className="bg-headerColor">
        <Header/>
        <AddLink/>
      </div>
      <CategoriesSection/>
      <Footer/>
    </>
  )
}

export default App;
