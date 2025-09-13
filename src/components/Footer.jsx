import React from 'react'
import "./Footer.css"
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { CiLocationArrow1 } from "react-icons/ci";
import { MdOutlineAccessTime } from "react-icons/md";
import { FaMessage } from "react-icons/fa6";



const Footer = () => {
  return (
    <div className='foot'>
      <div className='us'>
        <p className='cone'>Call us</p>
        <p className='ctwo'><IoCall /> + 123 4567 8905</p>
        <p className='ctwo'><IoCall /> + 876 5763 3597</p>
        <div className='icon'>
          <FaInstagram />
          <FaTwitter />
          <FaYoutube />
        </div>
      </div>

      <div className='cont'>
        <p className='act'>contacts</p>
        <p className='ress'><CiLocationArrow1 /> Address</p>
        <p style={{ color: '#f7c12c', fontSize: '18px' }}>LA, Vehicula Street, 58</p>
        <p className='king'><MdOutlineAccessTime /> Working Time</p>
        <div className='work'>
          <p>Monday - Friday:</p>
          <p>11:00-17:00</p>
        </div>
        <hr />
        <div className='work'>
          <p>Saturday:</p>
          <p>off</p>
        </div>
        <hr />
        <p className='scon'><FaMessage />  contact</p>
        <p style={{ color: '#f7c12c' }}>foodie@foodie.com</p>
      </div>
      <div className='spect'>
        <img className='bicon'src='https://img.freepik.com/premium-vector/gold-abstract-simplistic-burger-icon-black-background_95164-13311.jpg'></img>
        <p className='best'>The best burgers offer a combination of tastes and textures – sweet, sour, salt – with a bit of crunch. </p></div>
        
        
    </div>
  )
}

export default Footer
