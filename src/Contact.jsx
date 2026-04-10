import React from "react";
import "./Contact.css";

function Contact () {
  return (
    <div className = "contact" id="contact">
      <h2>Contact Us</h2>
      <form className="formc">
        <input id="name" type="text" placeholder="Your Name" />
        <input id = "Email" type="Email" required placeholder="Email Address"/>
        <textarea id="message" placeholder="Your Message" />
        <button>Send Message</button>
      </form>
    </div>
  )
}
export default Contact