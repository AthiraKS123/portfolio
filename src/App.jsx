import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Terminal,
  Database,
  Layout,
  Wrench,
  ExternalLink,
  ChevronRight,
  Code
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './App.css';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false); // Only show cursor when the mouse actually moves
    };

    const handleMouseEnter = () => setHidden(false);
    const handleMouseLeave = () => setHidden(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isHoverable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.classList.contains('glass-card') || 
        target.closest('.glass-card') ||
        target.classList.contains('social-link') ||
        target.closest('.social-link') ||
        target.classList.contains('nav-link') ||
        target.closest('.nav-link') ||
        target.classList.contains('btn') ||
        target.closest('.btn');
      
      setHovered(!!isHoverable);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (hidden) return null;

  return (
    <div 
      className={`custom-cursor ${hovered ? 'hovered' : ''}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
};

function App() {

  const projects = [
    {
      title: "Driver Management System",
      desc: "Full-stack MERN application featuring JWT authentication, comprehensive CRUD functionalities, and user-based access control. Implemented advanced filtering, pagination, and Redis caching to boost performance.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Redis"],
      github: "https://github.com/AthiraKS123/driver-management-system"
    },
    {
      title: "Qliq Care",
      desc: "Healthcare Service Management System with dynamic forms for efficient data management. Integrated WebSocket-based live chat for real-time communication and Google Meet scheduling for virtual consultations.",
      tech: ["React", "WebSockets", "Google Meet API", "Dynamic Forms"],
      github: "https://github.com/AthiraKS123/Qliq-React"
    },
    {
      title: "Addrive",
      desc: "Vehicle Ads System encompassing a robust admin dashboard with API integration. Features detailed analytics graphs for accurate performance tracking and data visualization.",
      tech: ["React", "REST API", "Chart.js", "Admin Dashboard"],
      github: "https://github.com/AthiraKS123/Addrive"
    },
    {
      title: "Axa",
      desc: "Water Delivery Management System to manage drivers, products, and orders. Integrated Google Maps API for real-time driver tracking and precise location pinning.",
      tech: ["React", "Google Maps API", "Responsive UI"],
      github: "https://github.com/AthiraKS123/Axa"
    },
    {
      title: "Netflix Clone",
      desc: "A visually stunning movie streaming interface built with modern web technologies, featuring seamless user authentication handled securely via Firebase.",
      tech: ["React", "Firebase Auth", "CSS3", "API Integration"],
      github: "#"
    }
  ];

  return (
    <div className="app-container">
      <CustomCursor />

      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-container container">
          <div className="nav-brand gradient-text">&lt;Athira.dev /&gt;</div>

          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </div>
      </nav>

      <main>

        {/* Hero Section */}
        <section className="hero container" id="home">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeIn} className="hero-greeting">
              Hello, I am
            </motion.span>

            <motion.h1 variants={fadeIn} className="hero-title">
              Athira K S
            </motion.h1>

            <motion.h2 variants={fadeIn} className="hero-subtitle gradient-text">
              MERN Stack Developer
            </motion.h2>

            <motion.p variants={fadeIn} className="hero-description">
              Crafting scalable full-stack applications and premium React-based admin dashboards.
              Specializing in secure REST APIs, JWT authentication, and creating responsive,
              dynamic user interfaces.
            </motion.p>

            <motion.div variants={fadeIn} className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                View My Work <ChevronRight size={20} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                Contact Me <Mail size={20} />
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section className="section container" id="about">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="section-title">
              <Terminal className="project-icon" /> About Me
            </h2>

            <div className="about-grid">

              <div className="about-text">
                <p style={{ marginBottom: '1.5rem' }}>
                  I'm a passionate MERN Stack Developer with a strong focus on building scalable web applications.
                  My expertise lies in developing seamless user experiences with React and crafting robust backends with Node.js.
                </p>

                <p>
                  I love optimizing performance, whether it's through Redis caching on the server or ensuring butter-smooth
                  animations on the client side. I hold a Bachelor of Computer Science from the University of Calicut.
                </p>

                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-value">MERN</div>
                    <div className="stat-label">Specialization</div>
                  </div>

                  <div className="stat-item">
                    <div className="stat-value">CS</div>
                    <div className="stat-label">University of Calicut</div>
                  </div>
                </div>
              </div>

              <div className="glass-card">

                <h3 className="skill-category-title">
                  <Layout
                    size={20}
                    style={{
                      display: 'inline',
                      verticalAlign: 'middle',
                      marginRight: '0.5rem'
                    }}
                  />
                  Frontend
                </h3>

                <div className="skill-tags" style={{ marginBottom: '1.5rem' }}>
                  {[
                    'React.js',
                    'JavaScript (ES6+)',
                    'HTML5',
                    'CSS3',
                    'SCSS',
                    'Tailwind CSS'
                  ].map(skill => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>

                <h3 className="skill-category-title">
                  <Database
                    size={20}
                    style={{
                      display: 'inline',
                      verticalAlign: 'middle',
                      marginRight: '0.5rem'
                    }}
                  />
                  Backend & Database
                </h3>

                <div className="skill-tags" style={{ marginBottom: '1.5rem' }}>
                  {[
                    'Node.js',
                    'Express.js',
                    'REST API',
                    'MongoDB',
                    'Mongoose',
                    'Redis'
                  ].map(skill => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>

                <h3 className="skill-category-title">
                  <Wrench
                    size={20}
                    style={{
                      display: 'inline',
                      verticalAlign: 'middle',
                      marginRight: '0.5rem'
                    }}
                  />
                  Tools & Libraries
                </h3>

                <div className="skill-tags">
                  {[
                    'Redux',
                    'Axios',
                    'Git',
                    'GitHub',
                    'Multer',
                    'Google Maps API'
                  ].map(skill => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="section container" id="experience">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="section-title">
              <Code className="project-icon" /> Work Experience
            </h2>

            <div className="experience-timeline">
              <div className="experience-item">

                <div className="exp-role">
                  Frontend Developer Intern
                </div>

                <div className="exp-company">
                  Techfifo
                </div>


                <ul className="exp-desc">
                  <li>Developed responsive admin dashboards using React.js and Tailwind CSS.</li>
                  <li>Implemented CRUD operations for campaigns, fleets, drivers, vehicles, and advertisements.</li>
                  <li>Built dynamic forms to manage partners, caretakers, services, and locations.</li>
                  <li>Integrated Google Meet scheduling directly from the frontend for virtual appointments.</li>
                </ul>

              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section className="section container" id="projects">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <h2 className="section-title">
              <Layout className="project-icon" /> Featured Projects
            </h2>

            <div className="projects-grid">

              {projects.map((project, idx) => (

                <motion.div
                  key={idx}
                  variants={fadeIn}
                  className="glass-card project-card"
                >

                  <div className="project-header">

                    <Terminal size={40} className="project-icon" />

                    <div className="project-links">

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub Repository"
                      >
                        <FaGithub size={20} />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={20} />
                      </a>

                    </div>
                  </div>

                  <h3 className="project-title">
                    {project.title}
                  </h3>

                  <p className="project-desc">
                    {project.desc}
                  </p>

                  <div className="project-tech">
                    {project.tech.map(t => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                </motion.div>
              ))}

            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section className="section container" id="contact">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="glass-card"
            style={{ textAlign: 'center', padding: '2rem 1.5rem' }}
          >

            <h2
              className="section-title"
              style={{ justifyContent: 'center' }}
            >
              Get In Touch
            </h2>

            <p
              style={{
                color: 'var(--text-secondary)',
                maxWidth: '600px',
                margin: '0 auto 1.5rem',
                fontSize: '1.05rem',
                lineHeight: '1.6'
              }}
            >
              I'm currently looking for new opportunities.
              Whether you have a question or just want to say hi,
              I'll try my best to get back to you!
            </p>

            <a
              href="mailto:ksathira3062@gmail.com"
              className="btn btn-primary"
              style={{ marginBottom: '1.5rem' }}
            >
              Say Hello <Mail size={18} />
            </a>

            <div className="contact-info">
              <p>
                <Phone
                  size={14}
                  style={{
                    display: 'inline',
                    verticalAlign: 'middle',
                    marginRight: '0.5rem'
                  }}
                />
                7025547768
              </p>

              <p>
                <Mail
                  size={14}
                  style={{
                    display: 'inline',
                    verticalAlign: 'middle',
                    marginRight: '0.5rem'
                  }}
                />
                ksathira3062@gmail.com
              </p>
            </div>

          </motion.div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer container">

        <div className="social-links">

          <a
            href="https://github.com/AthiraKS123"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <FaGithub size={24} />
          </a>

          <a
            href="https://linkedin.com/in/athira-k-s-8638a62b2"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <FaLinkedin size={24} />
          </a>

        </div>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem'
          }}
        >
          Designed & Built by Athira K S
        </p>

      </footer>
    </div>
  );
}

export default App;