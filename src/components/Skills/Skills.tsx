import { useEffect, useRef, useState } from 'react';
import {
  SiJavascript,
  SiC,
  SiPython,
  SiHtml5,
  SiTypescript,
  SiReact,
  SiDart,
  SiMysql,
  SiJquery,
  SiBootstrap,
  SiExpress,
  SiFlutter,
  SiFlask,
  SiDjango,
  SiNodedotjs,
  SiNextdotjs,
  SiAngular,
  SiMongodb,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGithub,
  SiJira,
  SiConfluence,
  SiAwslambda,
  SiAmazons3,
  SiAmazoncloudwatch,
} from 'react-icons/si';
import {
  FaJava,
  FaCloud,
  FaServer,
  FaBell,
  FaNetworkWired,
} from 'react-icons/fa';
import { MdSpeed } from 'react-icons/md';
import type { JSX } from 'react/jsx-runtime';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skillRatings: { [key: string]: number } = {
    C: 8,
    Java: 9,
    Python: 9,
    'HTML/CSS': 9,
    JavaScript: 9,
    TypeScript: 8,
    'React.js': 9,
    Dart: 7,
    SQL: 8,
    jQuery: 7,
    Bootstrap: 8,
    'Express.js': 8,
    Flutter: 7,
    Flask: 8,
    Django: 7,
    'Node.js': 8,
    'Next.js': 8,
    Angular: 6,
    CloudWatch: 7,
    CloudFormation: 6,
    SQS: 7,
    SNS: 7,
    EventBridge: 6,
    Lambda: 8,
    S3: 9,
    CloudFront: 7,
    WAF: 6,
    MySQL: 8,
    MongoDB: 7,
    Firebase: 8,
    Docker: 7,
    Git: 9,
    GitHub: 9,
    Jira: 8,
    Confluence: 7,
    'CI/CD': 7,
    'Problem Solving': 9,
    Communication: 8,
    'Team Leadership': 8,
    'Agile Mindset': 8,
    'Critical Thinking': 9,
    'Time Management': 8,
  };

  const createIcon = (className: string, Icon: React.ComponentType) => (
    <span className={className}>
      <Icon />
    </span>
  );

  const skillIcons: { [key: string]: JSX.Element } = {
    JavaScript: createIcon('skill-icon-js', SiJavascript),
    C: createIcon('skill-icon-c', SiC),
    Java: createIcon('skill-icon-java', FaJava),
    Python: createIcon('skill-icon-python', SiPython),
    'HTML/CSS': createIcon('skill-icon-html', SiHtml5),
    TypeScript: createIcon('skill-icon-typescript', SiTypescript),
    'React.js': createIcon('skill-icon-react', SiReact),
    Dart: createIcon('skill-icon-dart', SiDart),
    SQL: createIcon('skill-icon-mysql', SiMysql),
    jQuery: createIcon('skill-icon-jquery', SiJquery),
    Bootstrap: createIcon('skill-icon-bootstrap', SiBootstrap),
    'Express.js': createIcon('skill-icon-express', SiExpress),
    Flutter: createIcon('skill-icon-flutter', SiFlutter),
    Flask: createIcon('skill-icon-flask', SiFlask),
    Django: createIcon('skill-icon-django', SiDjango),
    'Node.js': createIcon('skill-icon-node', SiNodedotjs),
    'Next.js': createIcon('skill-icon-nextjs', SiNextdotjs),
    Angular: createIcon('skill-icon-angular', SiAngular),
    CloudWatch: createIcon('skill-icon-cloudwatch', SiAmazoncloudwatch),
    CloudFormation: createIcon('skill-icon-cloudformation', FaServer),
    SQS: createIcon('skill-icon-sqs', FaBell),
    SNS: createIcon('skill-icon-sns', FaBell),
    EventBridge: createIcon('skill-icon-eventbridge', FaNetworkWired),
    Lambda: createIcon('skill-icon-lambda', SiAwslambda),
    S3: createIcon('skill-icon-s3', SiAmazons3),
    CloudFront: createIcon('skill-icon-cloudfront', FaCloud),
    WAF: createIcon('skill-icon-waf', FaServer),
    MySQL: createIcon('skill-icon-mysql', SiMysql),
    MongoDB: createIcon('skill-icon-mongodb', SiMongodb),
    Firebase: createIcon('skill-icon-firebase', SiFirebase),
    Docker: createIcon('skill-icon-docker', SiDocker),
    Git: createIcon('skill-icon-git', SiGit),
    GitHub: createIcon('skill-icon-github', SiGithub),
    Jira: createIcon('skill-icon-jira', SiJira),
    Confluence: createIcon('skill-icon-confluence', SiConfluence),
    'CI/CD': createIcon('skill-icon-cicd', MdSpeed),
  };

  const skillCategories = [
    {
      category: 'Languages',
      skills: [
        'JavaScript',
        'C',
        'Java',
        'Python',
        'HTML/CSS',
        'TypeScript',
        'React.js',
        'Dart',
        'SQL',
        'jQuery',
      ],
    },
    {
      category: 'Frameworks',
      skills: [
        'Bootstrap',
        'Express.js',
        'Flutter',
        'Flask',
        'Django',
        'Node.js',
        'Next.js',
        'Angular',
      ],
    },
    {
      category: 'AWS Services',
      skills: [
        'CloudWatch',
        'CloudFormation',
        'SQS',
        'SNS',
        'EventBridge',
        'Lambda',
        'S3',
        'CloudFront',
        'WAF',
      ],
    },
    {
      category: 'Tools & Databases',
      skills: [
        'MySQL',
        'MongoDB',
        'Firebase',
        'Docker',
        'Git',
        'GitHub',
        'Jira',
        'Confluence',
        'CI/CD',
      ],
    },
  ];

  const [hoveredSkills, setHoveredSkills] = useState<{ [key: string]: string }>(
    skillCategories.reduce(
      (acc, cat) => ({ ...acc, [cat.category]: cat.skills[0] }),
      {}
    )
  );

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

  const handleSkillHover = (category: string, skill: string) => {
    setHoveredSkills((prev) => ({ ...prev, [category]: skill }));
  };

  const handleCategoryLeave = (category: string, defaultSkill: string) => {
    setHoveredSkills((prev) => ({ ...prev, [category]: defaultSkill }));
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`section skills-section ${isVisible ? 'animate' : ''}`}
    >
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-category"
              onMouseLeave={() =>
                handleCategoryLeave(category.category, category.skills[0])
              }
            >
              <h3 className="skill-category-title">{category.category}</h3>

              <div className="liquid-progress-wrapper-small visible">
                <div className="progress-info-small">
                  <span className="progress-skill-name-small">
                    {skillIcons[hoveredSkills[category.category]]}
                    <div className="loading">
                      <svg width="64px" height="48px">
                        <polyline
                          points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24"
                          id="back"
                        ></polyline>
                        <polyline
                          points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24"
                          id="front"
                        ></polyline>
                      </svg>
                    </div>{' '}
                    <span>{hoveredSkills[category.category]}</span>
                  </span>

                  <span className="progress-skill-rating-small">
                    {skillRatings[hoveredSkills[category.category]]}/10
                  </span>
                </div>
                <div className="chart-3d-small">
                  <div
                    className={`bar bar-${skillRatings[hoveredSkills[category.category]] * 10} cyan`}
                  >
                    <div className="face top">
                      <div className="growing-bar"></div>
                    </div>
                    <div className="face side-0">
                      <div className="growing-bar"></div>
                    </div>
                    <div className="face floor">
                      <div className="growing-bar"></div>
                    </div>
                    <div className="face side-a"></div>
                    <div className="face side-b"></div>
                    <div className="face side-1">
                      <div className="growing-bar"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="skill-tag"
                    style={{ '--i': i } as React.CSSProperties}
                    onMouseEnter={() =>
                      handleSkillHover(category.category, skill)
                    }
                  >
                    {skillIcons[skill]} {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
