import React from "react";
import "./About.css";
import { FaPizzaSlice } from "react-icons/fa";
import { IoCard } from "react-icons/io5";
import { FaHamburger } from "react-icons/fa";
import { HiUsers } from "react-icons/hi";

const About = () => {
  return (
    <div className="about-main">
      <div className="about-no">
        <div data-aos="fade-up" className="about-ig-text">
          <p className="to-one">|</p>
          <p className="to-two">Foodie-About</p>
          <h1 className="to-three">About</h1>
          <p className="to-four">
            It started with the simple aim of creating a haven for foodies that
            serves fresh delicious burgers that are priced right.
          </p>
        </div>
      </div>
      <div className="about-two-one">
        <div data-aos="fade-right" className="img-main">
          <img
            className="a-img-o"
            src="https://www.recipetineats.com/uploads/2019/08/Avocado-Chicken-Burgers_9.jpg"
          ></img>
          <div className="img-two-main">
            <img
              className="a-img-tw"
              src="https://www.nzherald.co.nz/resizer/v2/QPGYLL47IOH6ANJXBQSYB7OFVI.jpg?auth=de4c473568b020137ad12aba236305cbe258b063a712ce24cbc7fde7086b45fe&width=576&height=613&quality=70&smart=true"
            ></img>
            <img
              className="a-img-th"
              src="https://plus.unsplash.com/premium_photo-1683619761492-639240d29bb5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dmVnJTIwYnVyZ2VyfGVufDB8fDB8fHww"
            ></img>
          </div>
        </div>
        <div data-aos="fade-left" className="img-mainone">
          <h1 className="about-h">SOMETHING ABOUT FOODIE</h1>
          <p style={{ fontSize: "20px", marginTop: "-10px", width: "600px" }}>
            Foodie your ultimate destination for juicy, handcrafted burgers made
            with fresh ingredients and bold flavors. Bite into happiness, one
            burger at a time.
          </p>
          <p style={{ fontWeight: "bold", marginBottom: "0", marginTop: "0" }}>
            From the first sizzle on the grill to the last cheesy bite, every
            burger is a masterpiece made with love, freshness, and a pinch of
            foodie magic. Bite in, and taste the joy!
          </p>
          <div className="img-logo">
            <div>
              <img
                className="img-logo-o"
                src="https://img.freepik.com/premium-vector/good-food-logo-design_79169-10.jpg?w=360"
              ></img>
              <p className="one-p">Always Fresh Products</p>
            </div>
            <div>
              <img
                className="img-logo-t"
                src="https://static.vecteezy.com/system/resources/previews/027/527/022/non_2x/work-time-icon-logo-isolate-on-a-white-background-vector.jpg"
              ></img>
              <p className="two-p">Free & Fast Delivery</p>
            </div>
          </div>
          <button className="go-btn">Go To Menu</button>
        </div>
      </div>
      <div className="shift">
        <div  data-aos="zoom-in" className="shift-one">
          <p className="shift-our">OUR FEATURES</p>
          <div className="shift-two">
            <div>
              <FaPizzaSlice />
              <p className="zone">FRESH PRODUCTS</p>
              <p className="ztwo">
                We craft burgers with the freshest, locally-sourced ingredients.
                Every bite bursts with fresh flavor
              </p>
              <IoCard />
              <p className="zone">LOW PRICES</p>
              <p className="ztwo">
                Enjoy premium burgers at prices that make your wallet as happy
                as your taste buds
              </p>
            </div>
            <div>
              <FaHamburger />
              <p className="zone">ORGANIC MEAT</p>
              <p className="ztwo">
                We use only 100% organic, ethically-sourced meat for our burgers
                Every bite bursts with fresh flavor
              </p>
              <HiUsers />
              <p className="zone">PROFESSIONAL STAFF</p>
              <p className="ztwo">
                Our skilled and friendly staff serve every burger with care and
                expertise
              </p>
            </div>
          </div>
        </div>
        <div data-aos="fade-up" className="shift-four">
          <p className="line">|</p><p className="shift-six">BEST MENU</p>
          <p className="shifto">Discover a menu packed with mouth-watering flavors and unique creations</p>
          <p className="line">|</p><p className="shift-six">FREE DELIVERY</p>
          <p className="shifto">Enjoy your favorite burgers without leaving home. Foodie brings you fresh, hot meals with fast and free delivery</p>
          <p className="line">|</p><p className="shift-six">EVERYDAY SALES</p>
          <p className="shifto">At Foodie, great deals are served daily. Enjoy tasty burgers at irresistible prices every single day</p>
          <p className="line">|</p><p className="shift-six">SATISFIED CUSTOMERS</p>
          <p className="shifto">Our customers leave with full stomachs and happy hearts. At Foodie, your satisfaction is our biggest success</p>
        </div>
      
      
      </div>
    </div>
  );
};

export default About;
