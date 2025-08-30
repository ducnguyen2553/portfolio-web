import Hero from "./sections/Hero.jsx";
import NavBar from "./components/NavBar.jsx";
import TechnicalProficiency from "./sections/TechnicalProficiency.jsx";
import AboutMe from "./sections/AboutMe.jsx"
import MyProject from "./sections/MyProject.jsx";
import ContactMe from "./sections/ContactMe.jsx";
import Footer from "./sections/Footer.jsx"

const App = () => {
  return (
    <>
      <div>
        <NavBar />
        <Hero />
        <TechnicalProficiency />
        <AboutMe />
        <MyProject />
        <ContactMe />
        <Footer />
      </div>
    </>
  )
}

export default App