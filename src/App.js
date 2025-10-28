import Header from "./components/Header";
import AddLink from "./components/AddLink";
import CategoriesSection from "./components/CategoriesSection";
import Footer from "./components/Footer";


import Hive from "./assets/img/hive.jpg"

function App() {
  return (
    <>
      <div style={{ backgroundImage: `url(${Hive})` }}>
        <Header/>
        <AddLink/>
      </div>
      <CategoriesSection/>
      <Footer/>
    </>
  )
}

export default App;
