import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./WebComponents.css";

// ================= IMAGES =================


import p1 from "../../assets/A4 - 1 (14).png";
import p2 from "../../assets/A4 - 1 (15).png";
import p3 from "../../assets/A4 - 1 (16).png";
import p4 from "../../assets/A4 - 1 (17).png";
import p5 from "../../assets/A4 - 1 (19).png";

const WebComponents = () => {
  useEffect(() => {
    document.body.classList.add("loaded");
  }, []);

  const galleryImages = [
    {
      img: p1,
      // title: "Web Designs",
      // path: "/projects/web-design",
    },
    {
      img: p2,
      // title: "Poster Design",
      // path: "/projects/poster-design",
    },
    {
      img: p3,
      // title: "Brand Campaign",
      // path: "/projects/branding",
    },
    {
      img: p4,
      // title: "Food Ad Creative",
      // path: "/projects/food-ads",
    },
     {
      img: p5,
      // title: "Food Ad Creative",
      // path: "/projects/food-ads",
    },
   
  ];

  return (
    <>
      {/* GALLERY */}
      <section className="gallery">
        <h2 className="section-title">Web Design</h2>

        <div className="gallery-grid">
          {galleryImages.map((item, i) => (
            <Link
              to={item.path}
              className="gallery-card glow-border"
              key={i}
            >
              <img src={item.img} alt={item.title} />

                  {/* <div className="gallery-overlay">
                <h3>{item.title}</h3>
                <span>View Project →</span>
              </div> */}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default WebComponents;
