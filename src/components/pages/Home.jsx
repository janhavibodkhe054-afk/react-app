import React from 'react'
import { Link } from "react-router-dom";
import './Home.css';

const Home = () => {
  return (
    <div>
      <div className='buy'>
        <div className='pan'>
          <div data-aos="fade-right"className='cclo' style={{marginTop:'-30px'}}>
            <p className='times'>FROM 11 AM TO 12 PM </p>
            <h1>Best Burgers</h1>
            <div className='yellow'>
              <p>Enjoy fresh, delicious meals delivered to you in minutes, all through our easy-to-use website.</p>
              <div className='three'>
                <Link to='/viewgallery'><button className='one'>View gallery</button></Link>
              </div>
            </div>
          </div>
        </div>
        <div className='burg-img'>
          <img className='noodle' src='https://png.pngtree.com/background/20250209/original/pngtree-delicious-burger-with-many-ingredients-isolated-in-the-black-background-picture-image_16097369.jpg'></img>
        </div>
      </div>
      <img data-aos="fade-left"className='boy' src='src/image/free-delivery-service-concept-courier-fast-delivery-inscription-express-fast-free-delivery_476325-2590-removebg-preview.png'></img>
      <div className='two'>
        <div className='four'>
          <div data-aos="zoom-out">
          <span className='jone'>-50%</span>
          <h1 className='jtwo'>SPECIAL COMBO</h1>
          <h3 className='jthree'>A juicy beef patty with classic toppings like lettuce, tomato, onion, and pickles, served on a toasted bun.</h3>
          <button className='jfour'>BUY NOW</button>
        </div>
        </div>
        <div className='kone'>
          <img data-aos="fade-right"className='kk' src='https://www.shutterstock.com/image-photo/close-tasty-burger-isolated-on-600nw-2494691375.jpg'></img>
          <div className='ktwo'>
            <h1 className='kthree'>VEGGIE</h1>
            <h2 className='kfour'>BIG BURGER</h2>
            <p className='kfive'>Use a good quality ground beef with a balance of fat and lean. Season simply with salt. </p>
            <i class="fa-solid fa-cart-shopping"></i>
            <span className='ksix'>$15</span><button className='kten'>Buy Now</button>
          </div>
        </div>
        <div className='mone'>
          <div className='mtwo'>
            <h1 className='mthree'>CHICKEN</h1>
            <h2 className='mfour'>BURGER</h2>
            <p className='mfive'>Burgers bring people together, creating moments of shared happiness and satisfaction</p>
            <i class="fa-solid fa-cart-shopping"></i>
            <span className='msix'>$12</span><button className='kten'>Buy Now</button>
          </div>
          <img data-aos="fade-left"className='mm' src='https://thumbs.dreamstime.com/b/crispy-chicken-burger-white-background-golden-fresh-lettuce-sesame-bun-isolated-perfect-menus-promotions-375506113.jpg'></img>
        </div>
        <div className='pone'>
          <img data-aos="fade-right"className='pp' src='https://www.shutterstock.com/image-photo/classic-hamburger-isolated-white-600nw-2466335089.jpg'></img>
          <div className='ptwo'>
            <h1 className='pthree'>CLASSIC</h1>
            <h2 className='pfour'>BURGER</h2>
            <p className='pfive'>Tasty, delicious, and has me craving more on the first bite. Juicy, mouthwatering, and everything you'd ever want to savor.</p>
            <i class="fa-solid fa-cart-shopping"></i>
            <span className='psix'>$9</span><button className='kten'>Buy Now</button>
          </div>
        </div>
        <h1 className='rone'>HOW IT WORKS</h1>
        <div className='rtwo'>
          <div>
            <img className='imgo' src='https://img.freepik.com/premium-vector/cartoon-burger-vector-isolated-illustration_1247867-1334.jpg?semt=ais_hybrid&w=740&q=80'></img>
            <p className='xi'>Select Your Food</p>
          </div>
          <div>
            <img className='imgt' src='https://img.freepik.com/premium-vector/cute-burger-mascot-design-holding-money_700108-52.jpg'></img>
            <p className='xii'>Pay With Card or Cash</p>
          </div>
          <div>
            <img className='imgn' src='https://www.shutterstock.com/image-vector/hamburger-delivery-600nw-270260006.jpg'></img>
            <p className='xiii'>Pickup or Delivery</p>
          </div>
        </div>
        <p className='sone'>OUR CONTACT</p>
        <div className='smain'>
          <div>
            <img data-aos="flip-left"className='stwo' src='https://static.vecteezy.com/system/resources/previews/027/527/022/non_2x/work-time-icon-logo-isolate-on-a-white-background-vector.jpg'></img>
            <h2 className='date'>Monday - Friday</h2>
            <h2 className='tim'>11:00 - 00:00</h2>
          </div>
          <div><img img data-aos="flip-right"className='sthree' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaY4dOu-kwgX7xS1UmdFNwULYoRDaF0mN_lA5Q5ENiGXgIUlv1104fv_Si9PZsRGUs0VQ&usqp=CAU'></img>
            <h2 className='dateone'>+ 123 4567 8905</h2>
            <h2 className='timone'>+ 876 5763 3597</h2>
          </div>
          <div><img data-aos="flip-right"className='sfour' src='https://static.vecteezy.com/system/resources/thumbnails/042/755/876/small_2x/starred-location-glyph-orange-circle-icon-vector.jpg'></img>
            <h2 className='dateon'>12 spice Avenue</h2>
            <h2 className='timon'>Foodie Nagpur</h2>
          </div>
        </div>
        <p className='umain'>Follow on Instagram</p>
        <img className='omg' src='https://img.freepik.com/premium-vector/modern-logo-instagram-icon-white-background_578229-126.jpg'></img><p className='omgone'>@Foodie</p>

        <div className='uone'>

          <div className='uutwo'>
            <img className='utwo' src='https://assets.surlatable.com/m/2896efa204ec779/72_dpi_webp-REC-435223eggsburger.jpg'></img>
            <div className='over'>
              <div className='hover-text'>Egg </div>
            </div>
          </div>
          <div className='uutwo'>
            <img className='uthree' src='https://therecipecritic.com/wp-content/uploads/2024/05/the-best-burger-.jpg'></img>
            <div className='over'>
              <div className='hover-text'>Cheese </div>
            </div>
          </div>
          <div className='uutwo'>
            <img className='ufour' src='https://www.shutterstock.com/image-photo/burger-fries-coke-on-wood-600nw-1798650394.jpg'></img>
            <div className='over'>
              <div className='hover-text'>Drinks</div>
            </div>
          </div>
          <div className='uutwo'>
            <img className='ufive' src='https://thumbs.dreamstime.com/b/flying-ingredients-burger-cheeseburger-above-plate-wooden-cutting-board-dark-background-floating-air-table-143604566.jpg'></img>
            <div className='over'>
              <div className='hover-text'>Veggie </div>
            </div>
          </div>
          <div className='uutwo'>
            <img className='usix' src='https://www.dontgobaconmyheart.co.uk/wp-content/uploads/2020/03/cheeseburger-wraps.jpg'></img>
            <div className='over'>
              <div className='hover-text'>Buritos</div>
            </div>
          </div>
          <div className='uutwo'>
            <img className='usev' src='https://img.freepik.com/premium-photo/simple-burger-with-grilled-cutlet-fresh-tomatoes-melted-cheese_124507-67650.jpg'></img>
            <div className='over'>
              <div className='hover-text'>BBQ </div>
            </div>
          </div>


        </div>
      </div>


    </div>
  )
}

export default Home
