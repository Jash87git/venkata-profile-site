import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <nav className="navbar">
        <div className="logo">Venkata Naga Jaswanth Duggaraju</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Day Mode" : "Night Mode"}
          </button>
        </div>
      </nav>

      <section id="home" className="section home">
        <div className="hero">
          <div className="laptop-guy">
            <div className="head"></div>
            <div className="body"></div>
            <div className="laptop"></div>
            <div className="code-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <h1>AI/ML Professional</h1>
          <p>
            AI/ML professional with Expertise in Data Engineering / Architecture
            and Modeling.
          </p>
        </div>
      </section>

      <section id="education" className="section card">
        <h2>Education</h2>
        <p>PG Course in AI / ML - University of Austin - McCombs School of Business</p>
        <p>Bachelor’s in Technology</p>
      </section>

      <section id="experience" className="section card">
        <h2>Experience</h2>
        <p>18 years of professional experience</p>
        <p>
          Expertise in Data Engineering, Data Architecture, Data Modeling,
          AI/ML, Cloud, Analytics, and Enterprise Data Platforms.
        </p>
      </section>

      <section id="blog" className="section card">
        <h2>Blog</h2>
        <p>White paper links:</p>
        <ul>
          <li><a href="#">Fine-tuning LLMs with LoRA and QLoRA</a></li>
          <li><a href="#">RAG Architecture for Mortgage AI</a></li>
          <li><a href="#">AI/ML in Data Engineering</a></li>
        </ul>
      </section>

      <section id="contact" className="section card">
        <h2>Contact</h2>
        <p>Email: withjaswanth@example.com</p>
      </section>

      <footer>
        © 2026 Venkata Naga Jaswanth Duggaraju
      </footer>
    </div>
  );
}

export default App;