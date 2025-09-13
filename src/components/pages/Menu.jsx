import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import "./Menu.css";
import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <div className="shop-main">
      <div className="row-one">
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503071931747844_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Crispy veg Burger</p>
          <p className="p-two">
            Our best selling burger with crispy veg patty.
          </p>
          <p className="p-three">362kcal</p>
          <p className="p-four">
            ₹70<Link to="/buynowtwo"><button className="p-five">Buy Now</button></Link> 
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503082517693683_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Crispy chicken Burger</p>
          <p className="p-two">Crispy chicken patty burger, our best seller.</p>
          <p className="p-three">359.1kcal</p>
          <p className="p-four">
            ₹99<Link to="/buythree"><button className="p-five">Buy Now</button></Link>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503073957561193_482x264jpg"
            ></img>
          </div>
          <p className="p-one">BK veggie Burger</p>
          <p className="p-two">
            Our tribute to classic american taste,and food.
          </p>
          <p className="p-three">352.5kcal</p>
          <p className="p-four">
            ₹139<Link to="/buyfour"><button className="p-ffive">Buy Now</button></Link>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503065530206390_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Portbello Burger</p>
          <p className="p-two">
            Our tribute to classic american taste,and food.
          </p>
          <p className="p-three">415kcal</p>
          <p className="p-four">
            ₹149<Link to="/buynowone"><button className="p-ffive">Buy Now</button></Link>
          </p>
        </div>
      </div>
      <div className="row-two">
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250620130340825540_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Paneer royale Burger</p>
          <p className="p-two">
            60 gm paneer patty, sauces in square masala buns.
          </p>
          <p className="p-three">575.5kcal</p>
          <p className="p-four">
            ₹299<Link to="/buyfive"><button className="p-ffive">Buy Now</button></Link>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250620122221743232_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Fiery chicken Burger</p>
          <p className="p-two">
            Spicy fried chicken, loads of sauces in soft square masala
          </p>
          <p className="p-three">529.1kcal</p>
          <p className="p-four">
            ₹299<Link to="/buysix"><button className="p-ffive">Buy Now</button></Link>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250620141902483038_482x264jpg"
            ></img>
          </div>
          <p className="p-one">chicken tandoori Burger</p>
          <p className="p-two">
            Flame grilled tandoori chicken, veg khurchan in premimum burger
          </p>
          <p className="p-three">352.5kcal</p>
          <p className="p-four">
            ₹299<Link to='/buyseven'><button className="p-ffive">Buy Now</button></Link>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503050732712624_482x264jpg"
            ></img>
            <p className="p-one">Korean spicy chicken Burger</p>
            <p className="p-two">
              Crucnchy juicy whole chicken patty dunked burger
            </p>
            <p className="p-three">538.3kcal</p>
            <p className="p-four">
              ₹299<Link to='/buyeight'><button className="p-ffive">Buy Now</button></Link>
            </p>
          </div>
        </div>
      </div>
      <div className="row-one">
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503071931747844_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Crispy veg Burger</p>
          <p className="p-two">
            Our best selling burger with crispy veg patty.
          </p>
          <p className="p-three">362kcal</p>
          <p className="p-four">
            ₹70<button className="p-five">Buy Now</button>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503082517693683_482x264jpg"
            ></img>
          </div>
          <p className="p-one">Crispy chicken Burger</p>
          <p className="p-two">Crispy chicken patty burger, our best seller.</p>
          <p className="p-three">359.1kcal</p>
          <p className="p-four">
            ₹99<button className="p-five">Buy Now</button>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503073957561193_482x264jpg"
            ></img>
          </div>
          <p className="p-one">BK veggie Burger</p>
          <p className="p-two">
            Our tribute to classic american taste,and food.
          </p>
          <p className="p-three">352.5kcal</p>
          <p className="p-four">
            ₹139<button className="p-ffive">Buy Now</button>
          </p>
        </div>
        <div className="card">
          <div className="card_one">
            <img
              className="img-one"
              src="https://d1rgpf387mknul.cloudfront.net/products/PLP/web/2x_web_20250503065530206390_482x264jpg"
            ></img>
          </div>
          <p className="p-one">BK chicken Burger</p>
          <p className="p-two">
            Our tribute to classic american taste,and food.
          </p>
          <p className="p-three">415kcal</p>
          <p className="p-four">
            ₹149<button className="p-ffive">Buy Now</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
