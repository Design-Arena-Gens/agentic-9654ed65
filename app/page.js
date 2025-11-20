'use client';

import { useState } from 'react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'Real-time collaborative task management tool with drag-and-drop functionality and team features.',
      tech: ['Next.js', 'Firebase', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'Portfolio CMS',
      description: 'Custom content management system for creative professionals with media optimization and SEO tools.',
      tech: ['Vue.js', 'Express', 'MongoDB', 'AWS S3'],
      link: '#'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Interactive data visualization dashboard with real-time metrics and customizable reports.',
      tech: ['React', 'D3.js', 'Python', 'FastAPI'],
      link: '#'
    }
  ];

  const skills = {
    'Frontend': ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    'Backend': ['Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs', 'GraphQL'],
    'Database': ['PostgreSQL', 'MongoDB', 'Firebase', 'Redis'],
    'Tools': ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD', 'Jest']
  };

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          line-height: 1.6;
          color: #333;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        header {
          text-align: center;
          padding: 60px 20px;
          color: white;
        }

        h1 {
          font-size: 3.5rem;
          margin-bottom: 10px;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        .tagline {
          font-size: 1.3rem;
          opacity: 0.95;
          margin-bottom: 30px;
        }

        nav {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }

        .nav-btn {
          background: white;
          color: #667eea;
          border: none;
          padding: 12px 30px;
          border-radius: 25px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .nav-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }

        .nav-btn.active {
          background: #764ba2;
          color: white;
        }

        .content {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          margin-bottom: 40px;
        }

        .section {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        h2 {
          color: #667eea;
          font-size: 2.5rem;
          margin-bottom: 30px;
          border-bottom: 3px solid #667eea;
          padding-bottom: 10px;
        }

        .about-content {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #555;
        }

        .about-content p {
          margin-bottom: 20px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-top: 30px;
        }

        .project-card {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 30px;
          border-radius: 15px;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          border-color: #667eea;
        }

        .project-card h3 {
          color: #333;
          font-size: 1.5rem;
          margin-bottom: 15px;
        }

        .project-card p {
          color: #555;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }

        .tech-tag {
          background: #667eea;
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .project-link {
          display: inline-block;
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .project-link:hover {
          color: #764ba2;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 30px;
        }

        .skill-category {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 25px;
          border-radius: 15px;
          color: white;
        }

        .skill-category h3 {
          font-size: 1.5rem;
          margin-bottom: 20px;
          border-bottom: 2px solid rgba(255,255,255,0.3);
          padding-bottom: 10px;
        }

        .skill-category ul {
          list-style: none;
        }

        .skill-category li {
          padding: 8px 0;
          padding-left: 20px;
          position: relative;
        }

        .skill-category li:before {
          content: '▹';
          position: absolute;
          left: 0;
          color: white;
          font-weight: bold;
        }

        .contact-content {
          text-align: center;
          padding: 40px 0;
        }

        .contact-content p {
          font-size: 1.2rem;
          color: #555;
          margin-bottom: 30px;
        }

        .contact-links {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .contact-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px 40px;
          border-radius: 30px;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          display: inline-block;
        }

        .contact-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }

        footer {
          text-align: center;
          padding: 30px;
          color: white;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2.5rem;
          }

          .tagline {
            font-size: 1.1rem;
          }

          .content {
            padding: 25px;
          }

          h2 {
            font-size: 2rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        <header>
          <h1>Alex Morgan</h1>
          <p className="tagline">Full-Stack Web Developer | Building Digital Experiences</p>
          <nav>
            <button
              className={`nav-btn ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => setActiveSection('about')}
            >
              About
            </button>
            <button
              className={`nav-btn ${activeSection === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveSection('projects')}
            >
              Projects
            </button>
            <button
              className={`nav-btn ${activeSection === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveSection('skills')}
            >
              Skills
            </button>
            <button
              className={`nav-btn ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveSection('contact')}
            >
              Contact
            </button>
          </nav>
        </header>

        <div className="content">
          {activeSection === 'about' && (
            <div className="section">
              <h2>About Me</h2>
              <div className="about-content">
                <p>
                  Hello! I'm a passionate full-stack web developer with over 5 years of experience
                  building modern, responsive, and user-friendly web applications. I specialize in
                  creating seamless digital experiences that combine beautiful design with robust functionality.
                </p>
                <p>
                  My journey in web development started with a curiosity about how websites work,
                  and has evolved into a career where I get to solve complex problems and bring
                  ideas to life through code. I'm constantly learning new technologies and best
                  practices to stay at the forefront of web development.
                </p>
                <p>
                  When I'm not coding, you can find me contributing to open-source projects,
                  writing technical blog posts, or exploring the latest web technologies. I believe
                  in writing clean, maintainable code and creating applications that make a real
                  difference in people's lives.
                </p>
              </div>
            </div>
          )}

          {activeSection === 'projects' && (
            <div className="section">
              <h2>Featured Projects</h2>
              <div className="projects-grid">
                {projects.map((project, index) => (
                  <div key={index} className="project-card">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-tags">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <a href={project.link} className="project-link">View Project →</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'skills' && (
            <div className="section">
              <h2>Technical Skills</h2>
              <div className="skills-grid">
                {Object.entries(skills).map(([category, skillList], index) => (
                  <div key={index} className="skill-category">
                    <h3>{category}</h3>
                    <ul>
                      {skillList.map((skill, i) => (
                        <li key={i}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="section">
              <h2>Get In Touch</h2>
              <div className="contact-content">
                <p>
                  I'm always interested in hearing about new projects and opportunities.
                  Whether you have a question or just want to say hi, feel free to reach out!
                </p>
                <div className="contact-links">
                  <a href="mailto:alex.morgan@example.com" className="contact-btn">Email Me</a>
                  <a href="https://github.com" className="contact-btn">GitHub</a>
                  <a href="https://linkedin.com" className="contact-btn">LinkedIn</a>
                </div>
              </div>
            </div>
          )}
        </div>

        <footer>
          <p>&copy; 2024 Alex Morgan. Built with Next.js and deployed on Vercel.</p>
        </footer>
      </div>
    </>
  );
}
