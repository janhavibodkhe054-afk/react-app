import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import { FcGoogle } from "react-icons/fc";
import { PiAppleLogoBold } from "react-icons/pi";
import { FaFacebookF } from "react-icons/fa";

const Login = () => {
  return (
    <div className="log-main">
      <div img data-aos="flip-right" className="log-one">
        <div className="log-two">
          <h2 className="log-three">Sign in</h2>
          <button className="log-five">Create Account</button>
        </div>
        <div>
          <button className="btn-one">
            <FcGoogle /> Continue with Google
          </button>
        </div>
        <div>
          <button className="btn-one">
            <PiAppleLogoBold /> Continue with Apple
          </button>
        </div>
        <div>
          <button className="btn-one">
            <FaFacebookF /> Continue with Facebook
          </button>
        </div>
        <p className="text-two">Username or Email</p>
        <input className="text-one" type="text"></input>
        <p className="text-two">Password</p>
        <input className="text-one" type="text"></input>
        <div>
          <button className="one-six">Sign in & continue</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
