import React, { useState } from "react";
import Logo from "../components/Logo";

export default function Login() {
  const [activeTab, setActiveTab] = useState("user");

  return (
    <div className="login-container">

      {/* LEFT SIDE (INFO SECTION + ADS) */}
      <div className="left-section">
        <Logo />

        <div className="info-box">
          <h2>Upgrade Your Skills</h2>
          <p>Online & Government Approved Training Programs.</p>

          <div className="ad-box">
            <p>✔ 100% FREE Courses</p>
            <p>✔ Certification Available</p>
            <p>✔ Internship Support</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE LOGIN BOX */}
      <div className="right-section">

        {/* TABS */}
        <div className="login-tabs">
          <button 
            className={activeTab === "user" ? "active" : ""} 
            onClick={() => setActiveTab("user")}
          >
            User Login
          </button>

          <button 
            className={activeTab === "admin" ? "active" : ""} 
            onClick={() => setActiveTab("admin")}
          >
            Admin Login
          </button>
        </div>

        {/* FORM */}
        <div className="login-form">
          <input type="text" placeholder="Email / Mobile" />
          <input type="password" placeholder="Password" />

          <button className="login-btn">Login</button>

          <p className="forgot">Forgot Password?</p>

          {activeTab === "user" && (
            <p className="register">New User? <span>Register</span></p>
          )}
        </div>
      </div>
    </div>
  );
}
