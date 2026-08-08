import React, { useEffect, useMemo, useState } from 'react'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

const projects = [
  {
    number: '01',
    title: 'Clinic Queuing & Automated Door System',
    meta: 'Microcontrollers · Semester 3 · Feb 2025',
    category: 'Embedded',
    summary:
      'A microcontroller-based clinic queuing and automated entry system designed to coordinate patient flow and door access.',
    highlights: [
      'Arduino Uno with micro servo actuation',
      'Queue-driven automated access logic',
      'Team-based design, wiring and testing',
    ],
    tools: ['Arduino', 'C/C++', 'Servo'],
  },
  {
    number: '02',
    title: 'Solar-Powered Grass Cutting Machine',
    meta: 'Engineering Design Methodology · Semester 3 · Mar 2025',
    category: 'Design',
    summary:
      'Conceptual engineering design for a renewable-energy-powered mower, developed using a structured design methodology.',
    highlights: [
      'Working-principle development',
      'Renewable-energy design concept',
      'Concept presentation and evaluation',
    ],
    tools: ['Concept Design', 'Engineering Methodology'],
  },
  {
    number: '03',
    title: 'Rotary Inverted Pendulum Control',
    meta: 'Dynamic Systems · Semester 4 · Jul 2025',
    category: 'Control',
    summary:
      'A complete modelling, simulation and closed-loop control study for stabilising an inherently unstable rotary inverted pendulum.',
    highlights: [
      '4th-order state-space & Laplace modelling',
      'SolidWorks-to-Simscape Multibody workflow',
      'P, PD and PID controller comparison',
    ],
    tools: ['SolidWorks', 'MATLAB', 'Simulink', 'PID'],
  },
  {
    number: '04',
    title: 'Hybrid Active Magnetic Levitation System',
    meta: 'Advanced Control Systems · Semester 5 · Mar 2026',
    category: 'Control',
    summary:
      'A hybrid permanent-magnet and electromagnet actuator designed for zero-power steady-state levitation of a steel ball.',
    highlights: [
      'JMAG electromagnetic field simulation',
      'Non-linear curve fitting in MATLAB',
      'Discrete zero-power control with filtering',
    ],
    tools: ['JMAG', 'MATLAB', 'Simulink', 'FEA'],
  },
  {
    number: '05',
    title: 'Maze-Solving Robot',
    meta: 'Mechatronics System Design · Semester 5 · May 2026',
    category: 'Robotics',
    summary:
      'An autonomous robot integrating sensing, control logic and embedded hardware to navigate and solve a maze.',
    highlights: [
      'Sensor-driven path detection',
      'Autonomous decision-making logic',
      'Embedded hardware integration',
    ],
    tools: ['Arduino', 'Sensors', 'C/C++'],
  },
  {
    number: '06',
    title: 'Salinity Barrier / Canal Dam-Door System',
    meta: 'Mechanical Engineering Design · Semester 5 · May 2026',
    category: 'Design',
    summary:
      'Conceptual mechanical design of a canal salinity barrier with attention to procedure, measurement, safety and ergonomics.',
    highlights: [
      'Structured mechanical design procedure',
      'Measurement and safety considerations',
      'Ergonomic concept-level evaluation',
    ],
    tools: ['Mechanical Design', 'Safety', 'Ergonomics'],
  },
  {
    number: '07',
    title: 'AMW Tyre Punching Process Improvement',
    meta: 'Industry-Based Project · Ongoing · 2026',
    category: 'Industry',
    summary:
      'An industry-based investigation focused on identifying the root cause of a tyre punching process issue and developing a cost-effective corrective solution.',
    highlights: [
      'Production-line root-cause investigation',
      'Process data and workflow analysis',
      'Low-cost semi-automation exploration',
    ],
    tools: ['Root Cause Analysis', 'Manufacturing', 'Process Improvement'],
  },
]

const skillGroups = [
  {
    title: 'CAD & Design',
    icon: '◫',
    items: ['SolidWorks', 'AutoCAD (Basic)', 'Technical Drawing'],
  },
  {
    title: 'Simulation',
    icon: '⌁',
    items: ['MATLAB', 'Simulink', 'Simscape Multibody', 'JMAG Designer', 'Tinkercad'],
  },
  {
    title: 'Programming',
    icon: '</>',
    items: ['C', 'C++', 'Arduino'],
  },
  {
    title: 'Mechanical',
    icon: '⚙',
    items: ['Mechanical Maintenance', 'Preventive Maintenance', 'Brake Inspection', 'Fault Diagnosis'],
  },
  {
    title: 'Control Systems',
    icon: '∿',
    items: ['State-Space Modelling', 'Transfer Functions', 'PID/PD Control', 'Zero-Power Control'],
  },
  {
    title: 'Software',
    icon: '▦',
    items: ['Microsoft Word', 'Excel', 'PowerPoint'],
  },
]

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 6h16v12H4z" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.6 3.5 9 8l-2.1 1.8a15.8 15.8 0 0 0 7.3 7.3L16 15l4.5 2.4-.7 3.1c-.2.9-1 1.5-1.9 1.5C9.1 22 2 14.9 2 6.1c0-.9.6-1.7 1.5-1.9z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 9v10M6 5v.1M10 19V9h4v1.8c.9-1.3 2.1-2.2 4-2.2 3 0 4 2 4 5.2V19h-4v-4.6c0-1.5-.5-2.5-1.9-2.5-1.6 0-2.1 1.2-2.1 3.1v4" />
  </svg>
)

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
  </svg>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [scrolled, setScrolled] = useState(false)

  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [activeCategory])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className={`topbar ${scrolled ? 'topbar-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label="Go to home">
          <span className="brand-mark">GD</span>
          <span className="brand-name">Gapilakshan</span>
        </a>

        <button
          className={`menu-button ${menuOpen ? 'open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <button key={id} type="button" onClick={() => goTo(id)}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span /> Mechanical • Manufacturing • Control</div>
            <h1>
              Engineering ideas into
              <span> practical systems.</span>
            </h1>
            <p className="hero-lead">
              I’m <strong>Gapilakshan Dhamodharam</strong>, a Mechanical & Manufacturing Engineering undergraduate at the University of Ruhuna with hands-on experience in locomotive maintenance, system modelling, simulation, automation and robotics.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-ghost" href="/Gapilakshan_Dhamodharam_CV.pdf" download>
                <DownloadIcon /> Download CV
              </a>
            </div>

            <div className="quick-contact">
              <a href="mailto:gapilakshanthamodharam@gmail.com"><MailIcon /> Email</a>
              <a href="tel:+94714750557"><PhoneIcon /> +94 71 475 0557</a>
              <a href="https://www.linkedin.com/in/gapilakshan-dhamodharam-809634414" target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="portrait-orbit orbit-a" />
            <div className="portrait-orbit orbit-b" />
            <div className="portrait-card">
              <div className="portrait-frame">
                <img src="/profile.jpeg" alt="Portrait of Gapilakshan Dhamodharam" />
              </div>
              <div className="availability-card">
                <span className="status-dot" />
                <div>
                  <strong>Open to opportunities</strong>
                  <small>Maintenance • Manufacturing • Automation • Robotics</small>
                </div>
              </div>
            </div>
            <div className="floating-chip chip-one">SolidWorks</div>
            <div className="floating-chip chip-two">MATLAB / Simulink</div>
            <div className="floating-chip chip-three">Arduino</div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Portfolio highlights" data-reveal>
          <article><strong>7</strong><span>Engineering projects</span></article>
          <article><strong>1</strong><span>Industrial training placement</span></article>
          <article><strong>2027</strong><span>Expected graduation</span></article>
          <article><strong>3</strong><span>Languages</span></article>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading" data-reveal>
            <p>01 / About</p>
            <h2>Built around analysis, design and hands-on engineering.</h2>
          </div>

          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p className="large-copy">
                I work across the engineering design cycle — from concept development and mathematical modelling to CAD, simulation, prototyping and practical maintenance troubleshooting.
              </p>
              <p>
                My interests sit at the intersection of mechanical systems, industrial maintenance, control engineering, manufacturing, automation and robotics. I enjoy turning theoretical models into systems that can be analysed, tested and improved in the real world.
              </p>
            </div>
            <div className="focus-panel" data-reveal>
              <p className="panel-kicker">Current focus</p>
              <ul>
                <li><span>01</span> Maintenance & reliability engineering</li>
                <li><span>02</span> Manufacturing process improvement</li>
                <li><span>03</span> Dynamic systems & control</li>
                <li><span>04</span> Mechatronics, automation & robotics</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading compact" data-reveal>
            <p>02 / Experience</p>
            <h2>Industrial exposure where engineering meets the workshop floor.</h2>
          </div>

          <div className="experience-card" data-reveal>
            <div className="experience-side">
              <span className="experience-year">2025</span>
              <span className="experience-line" />
              <span className="experience-type">Industrial Training</span>
            </div>
            <div className="experience-main">
              <div className="experience-title-row">
                <div>
                  <p className="company">Sri Lanka Railways</p>
                  <h3>Industrial Trainee</h3>
                </div>
                <span className="date-pill">11 Aug — 31 Oct 2025</span>
              </div>
              <p className="experience-location">Chief Mechanical Engineer’s Workshops, Ratmalana</p>
              <div className="experience-columns">
                <div>
                  <h4>Workshop exposure</h4>
                  <ul>
                    <li>Diesel electric locomotive repair</li>
                    <li>Diesel engine auxiliaries</li>
                    <li>DC electrical machines & rewinding</li>
                    <li>Diesel hydraulic locomotive repair</li>
                    <li>Millwright shop</li>
                  </ul>
                </div>
                <div>
                  <h4>Key responsibilities</h4>
                  <ul>
                    <li>Preventive and corrective locomotive maintenance</li>
                    <li>Brake-system inspection and routine maintenance</li>
                    <li>Mechanical fault diagnosis, dismantling and assembly</li>
                    <li>Industrial safety and engineering documentation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="projects-header" data-reveal>
            <div className="section-heading compact">
              <p>03 / Projects</p>
              <h2>Selected academic, personal and industry work.</h2>
            </div>
            <div className="filter-row" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.number} data-reveal>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="category-pill">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-meta">{project.meta}</p>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-highlights">
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="tool-row">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading compact" data-reveal>
            <p>04 / Technical toolkit</p>
            <h2>Tools and methods I use to move from problem to solution.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title} data-reveal>
                <div className="skill-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading compact" data-reveal>
            <p>05 / Education & research</p>
            <h2>Engineering foundations strengthened through coursework and literature review.</h2>
          </div>

          <div className="education-layout">
            <article className="degree-card" data-reveal>
              <div className="degree-badge">UoR</div>
              <div>
                <p className="degree-time">2023 — Present · Expected 2027</p>
                <h3>B.Sc. (Hons) Mechanical & Manufacturing Engineering</h3>
                <p className="degree-school">University of Ruhuna</p>
                <p>
                  Relevant coursework: Machine Design, Manufacturing Processes, Control Systems, Mechatronics, Industrial Automation, CAD/CAM, Maintenance Engineering and Hydraulics.
                </p>
              </div>
            </article>

            <div className="research-stack">
              <article className="research-card" data-reveal>
                <span>Research review 01</span>
                <h3>Power Transformer Health Index and Life Span Assessment</h3>
                <p>Review of conventional and machine-learning-based approaches for transformer health assessment.</p>
                <small>Engineering Applications of Artificial Intelligence · 2025</small>
              </article>
              <article className="research-card" data-reveal>
                <span>Research review 02</span>
                <h3>A Review of Electric Vehicle Technology</h3>
                <p>Architectures, battery management, standards, AI, cyber security and interoperability challenges.</p>
                <small>IET Electrical Systems in Transportation · 2023</small>
              </article>
            </div>
          </div>
        </section>

        <section className="section activities-section">
          <div className="section-heading compact" data-reveal>
            <p>06 / Beyond engineering</p>
            <h2>Teamwork, discipline and communication outside the classroom.</h2>
          </div>
          <div className="activity-grid">
            <article data-reveal><span>01</span><h3>Carrom</h3><p>Active member of the Faculty of Engineering Carrom Team.</p></article>
            <article data-reveal><span>02</span><h3>Powerlifting</h3><p>Participant in university powerlifting tournaments.</p></article>
            <article data-reveal><span>03</span><h3>Teaching</h3><p>Conducted Tamil-language seminars for O/L and A/L students on science and engineering topics.</p></article>
            <article data-reveal><span>04</span><h3>Languages</h3><p>Tamil (Native) · English (Intermediate) · Sinhala (Conversational).</p></article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-card" data-reveal>
            <div>
              <p className="contact-kicker">Let’s build something useful.</p>
              <h2>Interested in maintenance, manufacturing, automation or robotics opportunities.</h2>
              <p>For internship opportunities, engineering collaborations or professional conversations, feel free to get in touch.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:gapilakshanthamodharam@gmail.com"><MailIcon /> Send an email</a>
              <a className="button button-outline-light" href="https://www.linkedin.com/in/gapilakshan-dhamodharam-809634414" target="_blank" rel="noreferrer"><LinkedInIcon /> Connect on LinkedIn</a>
              <a className="button button-outline-light" href="/Gapilakshan_Dhamodharam_CV.pdf" download><DownloadIcon /> Download CV</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-name">Gapilakshan Dhamodharam</div>
        <p>Mechanical & Manufacturing Engineering Undergraduate · Hali Ela, Badulla, Sri Lanka</p>
        <p>© 2026 Gapilakshan Dhamodharam. Portfolio built for professional presentation.</p>
      </footer>
    </div>
  )
}

export default App
