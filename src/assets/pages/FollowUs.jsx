import React from "react";
import "./FollowUs.css";

const FollowUs = () => {
  return (
    <section className="follow-section" id="contact">
      <div className="follow-overlay">
        <span className="follow-label">Follow US</span>
        <h2>
          Have an inquiry?
          <br />
          Text or call and ask Something.
        </h2>

        <div className="contact-info">
          <p>📞 +8801742-527137</p>
          <p>✉️ mdmaksedur17@gmail.com</p>
        </div>

        <div className="social-icons">
          <a href="#twitter" aria-label="Twitter">𝕏</a>
          <a href="#facebook" aria-label="Facebook">f</a>
          <a href="#instagram" aria-label="Instagram">◎</a>
          <a href="#linkedin" aria-label="LinkedIn">in</a>
        </div>
      </div>
    </section>
  );
};

export default FollowUs;