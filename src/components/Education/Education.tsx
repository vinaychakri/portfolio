import { useEffect, useRef, useState } from 'react';
import './Education.css';

const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const education = [
    {
      degree: 'Master of Science in Advanced Computer Science',
      institution: 'University of Leicester',
      duration: 'Jan 2020 - May 2022',
      location: 'United Kingdom',
      grade: 'MS',
      coursework:
        'Advance Web Technology, Mobile and Web Application, Semantic Web, Internet and Cloud Computing, Service Oriented Architecture',
    },
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'JNTU',
      location: 'India',
      duration: 'Aug 2015 - May 2019',
      grade: 'B',
      coursework:
        'Data Structures, OOP, DBMS, Web Technologies, Operating Systems, Computer Networks, Design and Analysis of Algorithms, AI, Machine Learning',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className={`section education-section ${isVisible ? 'animate' : ''}`}
    >
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`parent ${isVisible && index === 0 && hoveredIndex === null ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="card">
                <div className="logo">
                  <span className="circle circle1"></span>
                  <span className="circle circle2"></span>
                  <span className="circle circle3"></span>
                  <span className="circle circle4"></span>
                  <span className="circle circle5">
                    {edu.grade === 'MS' ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="white"
                        className="svg"
                      >
                        <path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="white"
                        className="svg"
                      >
                        <path d="M12 3L1 9l11 6 9-4.91V17h2V9z" />
                      </svg>
                    )}
                  </span>
                </div>
                <div className="glass"></div>
                <div className="content">
                  <span className="title">{edu.degree}</span>
                  <span className="text">
                    {edu.institution} - {edu.duration}
                  </span>
                  <div className="details">
                    <br></br>
                    <span className="detail">{edu.coursework}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
