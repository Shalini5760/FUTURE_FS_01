import "./styles/style.css";

import MotionCut from "./assets/certificates/MotionCut.jpeg";
import CodeAlpha from "./assets/certificates/CodeAlpha.jpeg";
import Novitech from "./assets/certificates/Novitech.jpeg";
import Nptel from "./assets/certificates/Nptel.jpeg";
import myphoto from "./myphoto.jpeg";
import BlueStock from "./assets/certificates/BlueStock.jpeg";
function App() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">Shalini</div>

        <nav>
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#certificates">Certificates</a>
  <a href="#contact">Contact</a>
</nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <p className="tag">FULL STACK WEB DEVELOPER</p>

        <h1>
          Building Modern & <br />
          Scalable Web Applications
        </h1>

        <p className="hero-text">
          I develop responsive full-stack applications with clean UI,
          secure backend systems, and real-world problem-solving solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            Explore Projects
          </a>

          <a
  href="/resume.pdf"
  download
  className="btn secondary-btn"
>
  Download Resume
</a>
        </div>
      </section>
   {/* ABOUT */}
<section className="section about-section" id="about">

  <div className="about-image">
    <img src={myphoto} alt="Shalini" />
  </div>

  <div className="about-content">
    <h2>About Me</h2>

    <p>
  I am a passionate Full Stack Web Developer focused on building 
  responsive, scalable, and user-friendly web applications. 
  I enjoy transforming ideas into real-world digital products 
  using modern frontend and backend technologies while continuously 
  improving my development skills.
</p>
  </div>

</section>
{/* SKILLS */}
<section className="section" id="skills">
  <h2>Skills</h2>

  <div className="card-grid">

    <div className="card">
      <h3>Frontend</h3>
      <p>HTML, CSS, JavaScript, React.js</p>
    </div>

    <div className="card">
      <h3>Backend</h3>
      <p>Node.js, Express.js,python,rest API</p>
    </div>

    <div className="card">
      <h3>Database</h3>
      <p>MongoDB, MySQL</p>
    </div>

    <div className="card">
      <h3>Tools</h3>
      <p>Git, GitHub, VS Code</p>
    </div>

  </div>
</section>
{/* PROJECTS */}
<section className="section" id="projects">
  <h2>Projects</h2>

  <div className="card-grid">

    <div className="card">
      <h3>Memory Mosaic</h3>

      <p>
        Interactive web app with draggable puzzle tiles
        using uploaded media.
      </p>

      <div className="buttons">
        <a
          href="https://github.com/Shalini5760/Memorymosaic"
          target="_blank"
          rel="noreferrer"
          className="btn small-btn"
        >
          GitHub
        </a>
      </div>
    </div>

    <div className="card">
      <h3>CivicSense AI</h3>

      <p>
        AI-powered complaint management platform for citizens.
      </p>

      <div className="buttons">
        <a
          href="https://github.com/Shalini5760/CivicSense-AI"
          target="_blank"
          rel="noreferrer"
          className="btn small-btn"
        >
          GitHub
        </a>
      </div>
    </div>

    <div className="card">
      <h3>Survey Case Tracking</h3>

      <p>
        Built a full-stack land dispute management system with
        real-time tracking, secure authentication, and analytics
        dashboards using Node.js and Prisma.
      </p>

      <div className="buttons">
        <a
          href="https://github.com/Shalini5760/
Survey-case-track"
          target="_blank"
          rel="noreferrer"
          className="btn small-btn"
        >
          GitHub
        </a>
      </div>
    </div>

  </div>
</section>

      {/* CERTIFICATES */}
<section className="section" id="certificates">
  <h2>Certificates</h2>

  <div className="card-grid">

    <div className="card">
      <h3>Python Programming</h3>
      <p>Issued by Motion Cut</p>

      <a
        href={MotionCut}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        View Certificate
      </a>
    </div>

    <div className="card">
      <h3>Frontend Development</h3>
      <p>Issued by Code Alpha</p>

      <a
        href={CodeAlpha}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        View Certificate
      </a>
    </div>

    <div className="card">
      <h3>Data Analytics</h3>
      <p>Issued by NoviTech</p>

      <a
        href={Novitech}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        View Certificate
      </a>
    </div>

    <div className="card">
      <h3>NPTEL Certification</h3>
      <p>Issued by NPTEL</p>

      <a
        href={Nptel}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        View Certificate
      </a>
    </div>

    <div className="card">
      <h3>BlueStock Internship</h3>
      <p>Issued by BlueStock</p>

      <a
        href={BlueStock}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        View Certificate
      </a>
    </div>

  </div>
</section>

           {/* CONTACT */}
      <section className="section" id="contact">
        <h2>Contact</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button className="btn submit-btn">
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <p>© 2026 Shalini. All rights reserved.</p>

        <div className="footer-links">

          <a
            href="https://github.com/Shalini5760"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shalini-e-9b212a362"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:shalinie162@gmail.com">
            Email
          </a>

        </div>

      </footer>

    </>
  );
}

export default App;
