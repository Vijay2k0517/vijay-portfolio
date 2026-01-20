import React, { useState, useEffect } from 'react';
import './App.css';
import { portfolioData } from './mock';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download,
  Menu,
  X,
  Code2,
  Briefcase,
  GraduationCap
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand" onClick={() => scrollToSection('home')}>
            <Code2 className="brand-icon" />
            <span className="brand-text">Vijay</span>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links-desktop">
            {['home', 'about', 'projects', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="nav-links-mobile">
            {['home', 'about', 'projects', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`nav-link-mobile ${activeSection === section ? 'active' : ''}`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-greeting">Hi, I'm Vijay 👋</h1>
            <h2 className="hero-title">{portfolioData.personal.title}</h2>
            <p className="hero-tagline">{portfolioData.personal.tagline}</p>
            
            <div className="hero-buttons">
              <Button 
                className="btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View Projects
              </Button>
              <Button 
                variant="outline" 
                className="btn-outline"
                onClick={() => window.open(portfolioData.personal.resumeUrl, '_blank')}
              >
                <Download size={18} className="btn-icon" />
                Download Resume
              </Button>
            </div>
          </div>

          <div className="hero-image">
            <div className="profile-placeholder">
              <img 
                src={portfolioData.personal.profileImage} 
                alt="Vijay Profile"
                className="profile-img"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <h2 className="section-title">About Me</h2>
          
          <div className="about-content">
            <div className="about-text">
              <p className="about-description">{portfolioData.about.description}</p>
            </div>

            <div className="about-highlights">
              <div className="highlight-card">
                <GraduationCap className="highlight-icon" />
                <h3 className="highlight-title">Education</h3>
                <p className="highlight-text">{portfolioData.about.education}</p>
              </div>

              <div className="highlight-card">
                <Briefcase className="highlight-icon" />
                <h3 className="highlight-title">Experience</h3>
                <p className="highlight-text">{portfolioData.about.company}</p>
              </div>

              <div className="highlight-card">
                <Code2 className="highlight-icon" />
                <h3 className="highlight-title">Focus Areas</h3>
                <p className="highlight-text">{portfolioData.about.focus}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-container">
          <h2 className="section-title">Technical Skills</h2>
          
          <div className="skills-grid">
            <div className="skill-category">
              <h3 className="skill-category-title">Frontend</h3>
              <div className="skill-badges">
                {portfolioData.skills.frontend.map((skill, index) => (
                  <Badge key={index} className="skill-badge">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="skill-category">
              <h3 className="skill-category-title">Backend</h3>
              <div className="skill-badges">
                {portfolioData.skills.backend.map((skill, index) => (
                  <Badge key={index} className="skill-badge">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="skill-category">
              <h3 className="skill-category-title">Database</h3>
              <div className="skill-badges">
                {portfolioData.skills.database.map((skill, index) => (
                  <Badge key={index} className="skill-badge">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="skill-category">
              <h3 className="skill-category-title">Languages</h3>
              <div className="skill-badges">
                {portfolioData.skills.languages.map((skill, index) => (
                  <Badge key={index} className="skill-badge">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="skill-category">
              <h3 className="skill-category-title">AI/ML</h3>
              <div className="skill-badges">
                {portfolioData.skills.aiml.map((skill, index) => (
                  <Badge key={index} className="skill-badge">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-container">
          <h2 className="section-title">Featured Projects</h2>
          
          <div className="projects-grid">
            {portfolioData.projects.map((project) => (
              <Card key={project.id} className="project-card">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                </div>

                <div className="project-problem">
                  <span className="project-label">Problem:</span>
                  <p>{project.problem}</p>
                </div>

                <div className="project-solution">
                  <span className="project-label">Solution:</span>
                  <p>{project.solution}</p>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.techStack.map((tech, index) => (
                    <Badge key={index} variant="secondary" className="tech-badge">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="project-links">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="project-btn"
                    onClick={() => project.githubUrl && window.open(project.githubUrl, '_blank')}
                    disabled={!project.githubUrl}
                  >
                    <Github size={16} className="btn-icon" />
                    GitHub
                  </Button>
                  <Button 
                    size="sm" 
                    className="project-btn-primary"
                    onClick={() => project.liveUrl && window.open(project.liveUrl, '_blank')}
                    disabled={!project.liveUrl}
                  >
                    <ExternalLink size={16} className="btn-icon" />
                    Live Demo
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="contact-content">
            <h2 className="contact-title">Let's build something impactful.</h2>
            <p className="contact-subtitle">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="contact-links">
              <Button 
                className="contact-btn"
                onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
              >
                <Mail size={20} className="btn-icon" />
                Send Email
              </Button>

              <div className="social-links">
                <Button
                  variant="outline"
                  size="icon"
                  className="social-btn"
                  onClick={() => window.open(portfolioData.personal.github, '_blank')}
                >
                  <Github size={20} />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="social-btn"
                  onClick={() => window.open(portfolioData.personal.linkedin, '_blank')}
                >
                  <Linkedin size={20} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-text">© Vijay — Built with purpose.</p>
      </footer>
    </div>
  );
}

export default App;
