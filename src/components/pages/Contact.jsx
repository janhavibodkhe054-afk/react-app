import React from "react";
import "./Contact.css";
import { FaRocket } from "react-icons/fa6";


const Contact = () => {
  return (
    <div className="contact">
      <div className="tact-main">
        <div data-aos="zoom-in-up"className="contact-one">
          <h1 className="h-one">CONTACT US</h1>
        </div>
      </div>
      <div>
        <form data-aos="zoom-in-up"className="format">
          <input className="format-one"type="text" placeholder="Your Name" />
          <input className="format-on"type="text" placeholder="Email Address" />
          <input className="format-two"type="text" placeholder="Enter Your Message" />
          <input className="send-btn"type="submit" value="Send Message" />
        </form>
      </div>

      <div className="contact-two">
        <div className="contact-three">
          <img
            className="contact-img-two"
            src="https://st2.depositphotos.com/5266903/8456/v/110/depositphotos_84568706-stock-illustration-phone-flat-orange-color-icon.jpg"
          ></img>
          <h4 className="contact-five">Contact us</h4>
          <p className="contact-six">Tel: +91 9876543210</p>
          <p className="hundred">Email: foodie@example.com</p>
        </div>
        <div className="contact-three">
          <img
            className="contact-img-two"
            src="https://media.istockphoto.com/id/1144366307/vector/orange-arrow-pointing-right-direction-symbol-orange-directional-arrow-sign-icon-flat-right.jpg?s=612x612&w=0&k=20&c=V2zLESW4YFuxW0t67pvftcPACE8mgWbPBxiSmd4Fhnk="
          ></img>
          <h4 className="contact-five">Corporate Office</h4>
          <p className="spice">
            12 Spice Avenue, Foodie, Nagpur,Maharashtra 400001 India
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
