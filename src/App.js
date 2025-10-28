import Header from "./components/Header";
import AddLink from "./components/AddLink";
import CategoriesAccordion from "./components/CategoriesAccordion";
import Footer from "./components/Footer";


import Hive from "./assets/img/hive.jpg"

function App() {
  return (
    <>
      <div style={{ backgroundImage: `url(${Hive})` }}>
        <Header/>
        <AddLink/>
      </div>
      <CategoriesAccordion/>
      <Footer/>
    </>
  )
}

export default App;
