import React from "react";
import "./App.css"

export default function Services() {
  const services = [
    "Web Development",
    "API and Database setup",
    "Frontend React Development",
    "Node.js Full-Stack apps",
    "Cybersecurity testing",
    "Technical Support"
  ];
  return (
    <section className="services-section">
      <h2>
        Services
      </h2>

      <div className="services-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <h3>{item}</h3>
          </div>
        ))}
      </div>

    </section> 
      
    
  );
}