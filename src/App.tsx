import Education from './components/Education/Education';
import Experience from './components/Experience';
import Header from './components/Header';
import Projects from './components/Projects';
import Skills from './components/Skills/Skills';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        <h2 className="section-title">Let's Connect</h2>

        <p className="contact-subtitle">
          Open to exciting opportunities and collaborations in software
          development
        </p>

        <div className="contact-info">
          <a href="mailto:vinaychakri143@gmail.com" className="contact-item">
            <span className="contact-icon">✉</span>
            <span>vinaychakri143@gmail.com</span>
          </a>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span>+44 (745) 943-4660</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <span> United Kingdom</span>
          </div>
        </div>
        <a
          href="mailto:vinaychakri143@gmail.com"
          className="contact-btn"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2024 Jogini Vinay Chakry. All rights reserved.</p>
      <div className="footer-positions">
        <p className="footer-subtitle">Leadership & Positions</p>
        <p>
          National Service Scheme Coordinator (2016-2018) | Class Representative
          (2016-2019) | Team Lead - Anveshana
        </p>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="app">
      <Header />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
