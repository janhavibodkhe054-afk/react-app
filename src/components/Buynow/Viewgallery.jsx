import React from 'react'
import "./Viewgallery.css"

const Viewgallery = () => {
  return (
    <div className='gallery-main'>
      <h2 data-aos="fade-down">OUR GALLERY</h2>
      <div className='gallery-one'>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://img.freepik.com/free-photo/delicious-food-presentation_23-2151914006.jpg?semt=ais_hybrid&w=740&q=80'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://leitesculinaria.com/wp-content/uploads/2022/06/indian-spiced-chicken-burgers.jpg'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://www.stetted.com/wp-content/uploads/2025/06/Chicken-Burger-Photo.jpg'></img>
      </div>
      <div className='gallery-one'>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://img.freepik.com/free-photo/delicious-burger-with-fresh-ingredients_23-2150857908.jpg?semt=ais_hybrid&w=740&q=80'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://foodess.com/wp-content/uploads/2023/07/Ground-Chicken-Burgers-1.jpg'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://brittanystager.com/wp-content/uploads/2016/05/Peanut-Butter-Chicken-Burger.jpg'></img>
      </div>
      <div className='gallery-one'>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://i.pinimg.com/736x/30/c3/47/30c347e91c4fd61b601ef70dae2a90c9.jpg'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://i.pinimg.com/736x/07/02/ad/0702ada85636983b15457157b118abd2.jpg'></img>
         <img data-aos="zoom-in-down"className='gallery-two'src='https://i.pinimg.com/736x/af/f9/33/aff9334682c468e5c3e5a4b8df89115b.jpg'></img>
      </div>
    </div>
  )
}

export default Viewgallery
