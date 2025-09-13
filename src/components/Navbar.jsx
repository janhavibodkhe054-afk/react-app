import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (

    <nav className="navbar">

      <span className='food'>Foodie</span>
      
      <div className='navbar-left'>
        <Link to="/" className='a'>
          <span className='ab'>Home</span>
        </Link>

        
        <Link to="/menu" className='a'>
          <span className='ab'>Menu</span>
        </Link>

        <Link to="/about" className='a'>
          <span className='ab'>About</span>
        </Link>

        <Link to="/contact" className='a'>
          <span className='ab'>Contact</span>
        </Link>
      </div>

      <div className='navbar-right'>
        <Link to="/login"><button className='login-btn'>
          Login
        </button></Link>
      </div>


    </nav>

  )
}

export default Navbar
