import React from "react";
import "./Gallery.css";
import g1 from "../assets/gallery-1.jpg";
import g2 from "../assets/gallery-2.jpg";
import g3 from "../assets/gallery-3.jpg";
import g4 from "../assets/gallery-4.jpg";
import g5 from "../assets/gallery-5.jpg";
import g6 from "../assets/gallery-6.jpg";

const Gallery = () => {
  return (
    <section className="gallery-section" id="review">
      <div className="container">
        <div className="section-heading">
          <h2>Our Gallery</h2>
          <p>
            The coffee shop name generator is a great tool for those that are
            deliberating what to call their new coffee.
          </p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-col">
            <img src={g1} alt="Coffee cup on beans" className="tall" />
            <img src={g2} alt="Latte art heart" className="short" />
          </div>

          <div className="gallery-col">
            <img src={g3} alt="Cappuccino on wooden table" className="short" />
            <img src={g4} alt="Milk pouring into iced coffee" className="tall" />
          </div>

          <div className="gallery-col">
            <img src={g5} alt="White coffee cup on wood" className="tall" />
            <img src={g6} alt="Splash coffee cup" className="short" />
          </div>
        </div>

        <div className="load-more-wrap">
          <button className="load-more-btn">LOAD MORE</button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;