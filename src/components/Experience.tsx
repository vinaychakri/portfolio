const Experience = () => {
  const experiences = [
    {
      title: 'Software Development Engineer',
      company: 'Poppulo',
      duration: 'Nov 2022 - Present',
      technologies:
        'JavaScript, AWS, Node.js, React, TypeScript, Next.js, GraphQL, REST',
      achievements: [
        'Optimized Microsoft Teams notification system performance by 90.6%, reducing processing time from 11.9 to 1.12 hours for 50,000 notifications',
        'Architected automated bot registration recovery system using Fibonacci-based retry intervals',
        'Developed Microsoft Teams Feedreader and SharePoint integration solutions',
        'Built interactive office navigation web application with floor plans and desk allocation',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'CG Mines',
      duration: '2021 - 2022',
      technologies:
        'MERN/MEAN Stack, JavaScript, React, Angular, Node.js, Express, REST APIs, AWS, MongoDB, MySQL',
      achievements: [
        'Implemented full-stack solutions using MERN/MEAN stack architecture',
        'Developed scalable REST APIs and integrated cloud services',
        'Collaborated with cross-functional teams to deliver enterprise solutions',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Creative Informatics',
      duration: 'Apr 2019 - Aug 2019',
      technologies: 'JavaScript, SQL, Biometric Systems',
      achievements: [
        'Developed biometric attendance system for workforce management',
        'Built and maintained company website with modern web technologies',
        'Implemented database operations and data flow management',
      ],
    },
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <div>
                  <h3 className="experience-title">{exp.title}</h3>
                  <div className="experience-company">{exp.company}</div>
                </div>
                <div className="experience-duration">{exp.duration}</div>
              </div>
              <div className="experience-tech">{exp.technologies}</div>
              <ul className="experience-achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
