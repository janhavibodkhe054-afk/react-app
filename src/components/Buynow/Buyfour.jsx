import React from "react";
import { Link } from "react-router-dom";
import "./Buynowone.css";

const Buyfour = () => {
  return (
    <div className="buy-ma">
      <div className="buy-one">
        <img
          className="b-img-o"
          src="https://media.istockphoto.com/id/1078667602/photo/spicy-homemade-chipotle-chicken-burger.jpg?s=612x612&w=0&k=20&c=uKi5dNNMVtWoKspnS8OPMShP8Tab1pVM-7Tgy_jid5s="
        />
        <div className="pa-main">
          <p className="pa-one">ORDER SUMMARY</p>
          <p className="pa-two">BK veggie Burger</p>
          <p className="pa-three">Delivery Details</p>
          <div >
            <input className="pa-four" type="text" value="Name"></input>
          </div>
          <div>
            <input className="pa-four"type="text" value="Phone Number"></input>
          </div>
          <div>
            <input className="pa-four"type="text" value="Address"></input>
          </div>
          <div>
            <input className="pa-four"type="text" value="Pincode"></input>
          </div>
        </div>
        <div data-aos="zoom-in-down"className="buy-main-two">
          <p className="now-one">BK veggie Burger</p>
          <p className="now-two">Juicy double patty with cheddar cheese, lettuce, and our secret sauce</p>
          <h3 className="price">₹139</h3>
          <div className="sizes">
            <button className="active">REGULAR</button>
            <button className="active">LARGE</button>
            <button className="active">JUMBO</button>
          </div>
          <h4>EXTRAS</h4>
          <div>
            <input className="check-btn"type="checkbox" /><span className="extra-one">CHEESE</span>
            <p className="rs">₹25</p>
          </div>
          <div>
            <input className="check-btn"type="checkbox" /><span className="extra-one">FRIES</span>
          <p className="rs">₹50</p>
          </div>
          <div>
            <input className="check-btn"type="checkbox"  /><span className="extra-one">EXTRA PATTY</span>
          <p className="rs">₹50</p>
          </div>
          <div>
            <input className="check-btn"type="checkbox" /><span className="extra-one">SAUCE</span>
          <p className="rs">₹30</p></div>
        <h4>QUANTITY</h4>
        <h4>PAYMENT OPTIONS</h4>
          <div className="payment">
            <button className="option">UPI</button>
            <button className="option">CARD</button>
            <button className="option">CASH ON DELIVERY</button>
          </div>
           <button className="place">PLACE ORDER</button>
           <Link to="/menu"><h3>BACK TO MENU</h3></Link>
        </div>
      </div>
    </div>
  );
};

export default Buyfour;