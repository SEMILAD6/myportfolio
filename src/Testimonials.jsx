import React from "react";
import "./Testimonial.css";

export default function Testimonials() {
  const testimonials = [
  {
    name: "John Doe",
    role: "Product Manager",
    company: "Fintech Corp",
    message: "Working with this developer was a game-changer for our project. Their expertise in React and Node.js helped us deliver a high-quality product on time."
  },
{
    name: "Sarah Ahmed",
    role: "Startup Founder",
    company: "Paystack Partner",
    message: "Highly recommend this developer! They were instrumental in building our MVP and their problem-solving skills were top-notch. We couldn't have launched without them."
  },
  {
    name: "Michael Lee",
    role: "CEO",
    company: "Web3 Startup",
    message: "Professional, reliable, and incredibly talented. This developer took our vision and turned it into a reality with clean code and innovative solutions. A true asset to any team!"
  },
  {
    name: "Daniel Okafor",
    role: "CEO",
    company: "TechNova Africa",
    message: "This developer is a true professional. They took our project from concept to completion with ease, delivering clean code and innovative solutions. A pleasure to work with!"
  },
  {
    name: "Aisha Bello",
    role: "UI/UX Designer",
    company: "DesignMint",
    message: "Collaborating with this developer was fantastic. They were receptive to feedback and worked seamlessly with our design team to create a user-friendly interface. Highly skilled and communicative!"
  },
  {
    name: "Samuel Johnson",
    role: "Software Engineer",
    company: "CloudX Systems",
    message: "This developer is a coding wizard! Their expertise in JavaScript and React was evident throughout our project. They consistently delivered high-quality work and were a great team player. Would love to work with them again!"
  }

 ]

  return (
    <section className="testimonials">
      <h2>Testimonials</h2>
      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <p className="message">"{item.message}"</p>
            <h4>{item.name}</h4>
            <span>{item.role} . {item.company}</span>
          </div>
        ))}
      </div>
    </section>
  )
}