import React from "react";
import "./UpdateNews.css";
import news1 from "../assets/news-1.jpg";
import news2 from "../assets/news-2.jpg";
import news3 from "../assets/news-3.jpg";

const newsList = [
  {
    id: 1,
    title: "Coffe beans",
    text: "These advertising mottos are targeted to the 56% of coffee drinking consumers.",
    image: news1,
  },
  {
    id: 2,
    title: "Coffe beans",
    text: "These advertising mottos are targeted to the 56% of coffee drinking consumers.",
    image: news2,
  },
  {
    id: 3,
    title: "Coffe beans",
    text: "These advertising mottos are targeted to the 56% of coffee drinking consumers.",
    image: news3,
  },
];

const UpdateNews = () => {
  return (
    <section className="news-section" id="about">
      <div className="container">
        <div className="section-heading">
          <h2>Update News</h2>
          <p>
            A cup of brewed coffee represents a contribution of up to 1.8 grams
            of fiber of the recommended.
          </p>
        </div>

        <div className="news-grid">
          {newsList.map((item) => (
            <article className="news-card" key={item.id}>
              <img src={item.image} alt={item.title} className="news-img" />
              <div className="news-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#news-detail" className="learn-more">
                  Learn More <span>&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpdateNews;