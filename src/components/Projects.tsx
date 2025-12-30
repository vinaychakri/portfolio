const Projects = () => {
  const projects = [
    {
      title: 'Collaborative Whiteboard',
      technologies:
        'JavaScript, React.js, Express, Node.js, Redis, Socket.io, Docker, AWS',
      description:
        'Engineered real-time collaborative whiteboard platform with React frontend and Node.js backend for university professors. Implemented real-time data synchronization using Socket.io and orchestrated containerized deployment to private cloud using Docker.',
    },
    {
      title: 'Covid Vaccination Test',
      technologies: 'Dart, Flutter, Firebase, REST APIs',
      description:
        'Created mobile application for comparative analysis of vaccine variants using Flutter and Firebase. Implemented QR code scanning for vaccine identification and symptom tracking features with analytics dashboard for medical professionals.',
    },
    {
      title: 'EVENTO',
      technologies: 'MERN Stack, JavaScript, React, MongoDB, Express, REST API',
      description:
        'Developed university event management system with role-based access control. Built admin interface for event CRUD operations, data-based search, and comment analysis. Implemented user features including event registration, suggestions, and search functionality.',
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Academic Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-tech">{project.technologies}</div>
              <p className="project-description">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
