import React from "react";
import "./Home.css";
import heroImage from "./assets/IMG_6889.jpg";
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet"/>;

function Home() {
  return(
    <div className="home" id="home">
      <img src= {heroImage} alt ="Hero" />
      <h2><span>Hello, I'm Semilore</span></h2>
      <p>I'm a passionate Web developer creating clean and functional design</p>
      <div className="buttons">
        <button
        className="btn"
        onclick ={() => 
        document.getElementById("Projects").scrollIntoView({behavior:"smooth"})
        }>
          View Projects
        </button>
        
        <button 
         className="btn"
         onclick ={() => 
        document.getElementById("Contact").scrollIntoView({behavior:"smooth"})
        }>
          Contact Me
        </button>
      </div>
    </div>
  );
}

export default Home;