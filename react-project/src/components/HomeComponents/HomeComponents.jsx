import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import "./HomeComponents.css";

// ================= IMAGES =================
import p1 from "../../assets/back1.jpg";
import p2 from "../../assets/back2.jpg";
// import p3 from "../../assets/back1.jpg";
// import p4 from "../../assets/back2.jpg";
import heroImg from "../../assets/me3-removebg-preview.png";



const HomeComponents = () => {
  useEffect(() => {
    document.body.classList.add("loaded");
  }, []);

  const portfolioImages = [{
    img: p1,
    title: "Web Designs",
    path: "/web",
  },
  {
    img: p2,
    title: "Poster Design",
    path: "/graphic",
  },];

  // const blogImages = [
  //   { img: p1, title: "Creative UI", desc: "Modern UI portfolio trends" },
  //   { img: p2, title: "UX Thinking", desc: "How users interact today" },
  //   { img: p3, title: "Minimal Design", desc: "Clean visual systems" },
  //   { img: p4, title: "Future Web", desc: "Next-gen experiences" },
  // ];

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar fade-down">
        <div className="logo">SABA SHEIKH</div>
        <nav>
          <a href="/">Home</a>
          <a href="/web">Portfolio</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-left">
          <h1 className="reveal-text">SABA SHEIKH</h1>
          {/* <p className="fade-up">
            I'm Glenn Chapman — Designer based in San Francisco
          </p> */}
        </div>
        <div className="hero-right">
          <img src={heroImg} alt="Designer Portfolio" />
        </div>
      </section>

      {/* PORTFOLIO */}
      {/* <section className="portfolio" id="portfolio">
        <h2 className="section-title">Portfolio</h2>

        <div className="portfolio-grid">
          {portfolioImages.map((img, i) => (
            i === 0 ? (
              <Link to="/about" key={i}>
                <div className="item hover-glow">
                  <img src={img} alt={`portfolio-${i}`} />
                </div>
              </Link>
            ) : (
              <a href="" key={i}>
                <div className="item hover-glow">
                  <img src={img} alt={`portfolio-${i}`} />
                </div>
              </a>
            )
          ))}
        </div>
      </section> */}
      {/* PORTFOLIO */}
      <section className="gallery">


        <div className="gallery-grid">
          {portfolioImages.map((item, i) => (
            <Link
              to={item.path}
              className="gallery-card glow-border"
              key={i}
            >
              <img src={item.img} alt={item.title} />

              <div className="gallery-overlay">
                <h3>{item.title}</h3>
                <span>View Project →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BRANDS */}
      {/* <section className="brands">
        {["Puma", "PayPal", "Adobe", "Google"].map((b, i) => (
          <span key={i} className="brand-hover">
            {b}
          </span>
        ))}
      </section> */}

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-box">
          <div
            className="about-img float"
            style={{ backgroundImage: `url(${p2})` }}
          ></div>

          <div className="about-text fade-up">
            <h2 className="about-title">About Me</h2>
            <p>
              I am Saba, a Diploma-qualified Software Engineer with a strong focus on
              Frontend Development and UI/UX design.
              <br />
              <br />
              I specialize in creating responsive, user-friendly interfaces and have
              hands-on experience with HTML, CSS, JavaScript, Bootstrap, PHP, Laravel,
              and Angular.
              <br />
              <br />
              My full-stack background enables me to build visually engaging designs
              backed by reliable, scalable systems.
            </p>
            <button className="btn-glow">Hire Me</button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <h2 className="section-title">My Services</h2>

        <div className="service-grid">
          {[
            "Graphic Design",
            "Web Design",
            "Web Development",
            "WordPress",
            "Mobile Apps",
          ].map((s, i) => (
            <div className="service card-float" key={i}>
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills">
        <h2 className="section-title">My Skills</h2>

        <div className="skills-grid">
          {[
            { name: "Design", value: 90 },
            { name: "HTML / CSS", value: 99 },
            { name: "JavaScript", value: 95 },
            { name: "UI/UX", value: 100 },
            { name: "MySQL", value: 100 },

          ].map((skill, i) => (
            <div className="skill" key={i}>
              <span>{skill.name}</span>
              <div className="progress">
                <div style={{ width: `${skill.value}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* TESTIMONIAL */}
      <section className="testimonial fade-up">
        <p>
          “Design is not just what it looks like and feels like. Design is how it
          works.”
        </p>
        <h4>—---</h4>
      </section>

      {/* BLOG */}
      {/* <section className="blog">
        <h2 className="section-title">My Journal</h2>

        <div className="blog-grid">
          {blogImages.map((item, i) => (
            <div className="blog-card hover-glow" key={i}>
              <img src={item.img} alt={item.title} />
              <div className="blog-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* CONTACT */}
      <section className="contact" id="contact">
        <h2 className="section-title">Get In Touch</h2>
        <p>Sababintenasim@gmail.com</p>
        <p>Phone: +92 318 6330581</p>
      </section>

      <footer>
        <p>© 2026 Portfolio</p>
      </footer>
    </>
  );
};

export default HomeComponents;
