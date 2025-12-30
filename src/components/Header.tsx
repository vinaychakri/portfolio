import { useState, useEffect, useMemo } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import profileImage from '../assets/profile.jpeg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => {
        const random = () => Math.random();
        const symbols = [
          '</>',
          '&&',
          '||',
          '!=',
          '==',
          '++',
          '--',
          '<html>',
          '</div>',
          'var',
          'let',
          'const',
          'function',
          'return',
          'if',
          'else',
          'for',
          'while',
          'class',
          'import',
          'export',
        ];
        return {
          key: i,
          symbol: symbols[Math.floor(random() * symbols.length)],
          left: random() * 100,
          top: random() * 100,
          animationDuration: random() * 20 + 15,
          animationDelay: random() * 0,
          fontSize: random() * 20 + 12,
        };
      }),
    []
  );

  const navItems = [
    'Home',
    'Skills',
    'Education',
    'Experience',
    'Projects',
    'Contact',
  ];

  const socialLinks = [
    {
      href: 'https://github.com/vinaychakri',
      label: 'GitHub',
      icon: <FaGithub size={24} />,
    },
    {
      href: 'https://www.linkedin.com/in/vinay-chakri-jogini/',
      label: 'LinkedIn',
      icon: <FaLinkedin size={24} />,
    },
    {
      href: 'mailto:vinaychakri143@gmail.com',
      label: 'Email',
      icon: <FaEnvelope size={24} />,
    },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'nav-scrolled' : ''}`}
      >
        <div className="container">
          <div className="nav-content">
            <div className="logo-jvc">JVC</div>
            <div className="nav-links">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              ))}
            </div>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
          {isMenuOpen && (
            <div className="mobile-menu">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="particles">
            {particles.map((particle) => (
              <div
                key={particle.key}
                className="code-particle"
                style={{
                  left: particle.left + '%',
                  top: particle.top + '%',
                  animationDuration: `${particle.animationDuration}s`,
                  animationDelay: `${particle.animationDelay}s`,
                  fontSize: particle.fontSize + 'px',
                }}
              >
                {particle.symbol}
              </div>
            ))}
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-left">
            <div className="subtitle hero-animate-1">
              SOFTWARE DEVELOPMENT ENGINEER
            </div>
            <h1 className="hero-title hero-animate-2">JOGINI VINAY CHAKRY</h1>
            <p className="hero-description hero-animate-3">
              Full-stack engineer with 3+ years of Industry experience building
              scalable web applications and cloud infrastructure. Delivered
              high-impact features including developer portals, agent creation
              workflows, and optimized notification systems at Poppulo. Skilled
              in React, Node.js, AWS infrastructure, and cross-functional
              collaboration to ship production-grade solutions.
            </p>
            <div className="hero-year hero-animate-4">Est. 2019</div>
            <div className="social-links hero-animate-5">
              {socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="social-btn"
                  data-tooltip={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: `${1.3 + index * 0.1}s` }}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <div className="capybara-container">
              <div className="capybaraloader">
                <div className="capybara">
                  <div className="capyhead">
                    <div className="capyear">
                      <div className="capyear2"></div>
                    </div>
                    <div className="capyear"></div>
                    <div className="capymouth">
                      <div className="capylips"></div>
                      <div className="capylips"></div>
                    </div>
                    <div className="capyeye"></div>
                    <div className="capyeye"></div>
                  </div>
                  <div className="capyleg"></div>
                  <div className="capyleg2"></div>
                  <div className="capyleg2"></div>
                  <div className="capy"></div>
                </div>
                <div className="loader">
                  <div className="loaderline"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image hero-animate-6">
              <img src={profileImage} alt="Jogini Vinay Chakry" />
            </div>
          </div>

          <a href="#skills" className="scroll-indicator hero-animate-7">
            ↓
          </a>
        </div>
      </section>
    </>
  );
};

export default Header;
