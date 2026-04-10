import React from "react";
import About from './components/About.jsx';
import Footer from "./Footer.jsx"
import Contact from "./Contact.jsx";
import Projects from "./Projects.jsx";
import Skills from "./skills.jsx";
import Home from "./Home.jsx";
import WhatsappFloat from "./WhatsappFloat.jsx";
import HireMeFloat from "./HireMeFloat.jsx";
import Navbar from "./NavBar.jsx";
import Services from "./Services.jsx";
import Testimonials from "./Testimonials.jsx";
function App() {
  return (
  <div className= "App">
    <Navbar/>
    <h2 style={{padding: "20px"}}>Welcome to my Portfolio</h2>
    <Home/>
    <About/>
    <Skills/>
    <Projects/>
    <Services/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    <HireMeFloat/>
    <WhatsappFloat/>
    
  </div>

  
  
  );

}

export default App;