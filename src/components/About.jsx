import React from "react";
import'./About.css';
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet"/>;


function About() {
  return (
    <div className="about" id="about">
      <h2 style={{color: '', fontSize: '14px'}}>I'm a self taught developer skilled in Javascript, React and technologies like Express and Mysql. I enjoy building apps that make life easier</h2>
      <ul style={{color: 'yellow', fontSize: '10px'}}>
        <li>Frontend: React, Javascript, HTML, CSS</li>
        <li>Backend: Node.Js, Express.js, Mysql</li>
        <l1>Tools: Git, APIs, Authentication</l1>
      </ul>
    </div>
  );
};

export default About;