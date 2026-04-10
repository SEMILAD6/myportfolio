import {FaWhatsapp} from "react-icons/fa";
import "./WhatsappFloat.css";

export default function WhatsappFloat() {
  return (
    <a
      href="https://wa.me/2347026252024"
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}

